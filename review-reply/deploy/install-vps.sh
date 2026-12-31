#!/usr/bin/env bash
# Install or update Review Reply on an Ubuntu/Debian VPS with 16 GB RAM.
#
# First point a domain (A record) to this server, then run as root:
#   DOMAIN=reviews.example.com bash install-vps.sh
#
# Options, written before "bash":
#   MODEL=gemma4:e4b        a smaller, faster free AI for a server with less memory
#   REF=<branch or commit>  code to install (default: main)
#
# Running it again updates the code. Clients, settings and .env are kept.
set -euo pipefail
trap 'printf "\n\033[1;31mERROR: the installer stopped at line %s. Send this screen to your developer.\033[0m\n" "$LINENO" >&2' ERR

REPO="eeatminds/Projects"
REF="${REF:-main}"
DOMAIN="${DOMAIN:-}"
MODEL="${MODEL:-}"
APP_DIR="${APP_DIR:-/opt/review-reply}"
SERVICE="review-reply"
APP_USER="reviewreply"
PORT=3100

say() { printf '\n\033[1;34m==> %s\033[0m\n' "$*"; }
warn() { printf '\033[1;33m%s\033[0m\n' "$*"; }
die() { printf '\n\033[1;31mERROR: %s\033[0m\n' "$*" >&2; exit 1; }

[ "$(id -u)" -eq 0 ] || die "Run this as root."
command -v apt-get >/dev/null || die "This needs Ubuntu or Debian."
[ -n "$DOMAIN" ] || die "Write your domain first, like: DOMAIN=reviews.example.com bash install-vps.sh"

say "Installing system packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq curl ca-certificates unzip caddy zstd >/dev/null

node_ok() { command -v node >/dev/null && node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>22||(a===22&&b>=13)?0:1)'; }
if ! node_ok; then
  say "Installing Node.js 22"
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash - >/dev/null
  apt-get install -y -qq nodejs >/dev/null
fi
NODE_BIN="$(command -v node)"

say "Downloading the app (version: $REF)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
curl -fsSL "https://codeload.github.com/$REPO/zip/refs/heads/$REF" -o "$TMP/src.zip" 2>/dev/null \
  || curl -fsSL "https://codeload.github.com/$REPO/zip/$REF" -o "$TMP/src.zip" \
  || die "Could not download '$REF' from github.com/$REPO."
unzip -q "$TMP/src.zip" -d "$TMP"
SRC="$(find "$TMP" -mindepth 2 -maxdepth 2 -type d -name review-reply | head -1)"
[ -n "$SRC" ] || die "The download has no review-reply folder."

id "$APP_USER" >/dev/null 2>&1 || useradd --system --home-dir "$APP_DIR" --shell /usr/sbin/nologin "$APP_USER"
mkdir -p "$APP_DIR"
if systemctl is-active --quiet "$SERVICE" 2>/dev/null; then systemctl stop "$SERVICE"; fi
find "$APP_DIR" -mindepth 1 -maxdepth 1 ! -name data ! -name .env -exec rm -rf {} +
cp -a "$SRC/." "$APP_DIR/"
cd "$APP_DIR"

say "Installing packages"
npm_config_update_notifier=false npm ci --omit=dev --no-audit --no-fund --loglevel=error

set_env() { if grep -qE "^#? *$1=" .env; then sed -i -E "s|^#? *$1=.*|$1=$2|" .env; else printf '%s=%s\n' "$1" "$2" >> .env; fi; }
random() { "$NODE_BIN" -p "require('crypto').randomBytes($1).toString('hex')"; }
NEW_PASSWORD=""
if [ ! -f .env ]; then
  cp .env.example .env
  NEW_PASSWORD="$(random 8)"
  set_env ADMIN_PASSWORD "$NEW_PASSWORD"
  set_env APP_SECRET "$(random 32)"
fi
set_env HOST 127.0.0.1 # only Caddy (https) talks to the app
set_env PORT "$PORT"
set_env PUBLIC_URL "https://$DOMAIN"
[ -z "$MODEL" ] || set_env OLLAMA_MODEL "$MODEL"
MODEL="$(sed -n 's/^OLLAMA_MODEL=//p' .env)"
mkdir -p data
chown -R "$APP_USER:$APP_USER" "$APP_DIR"
chmod 600 .env
chmod 700 data

say "Installing the free AI ($MODEL). This is a big download."
MEM_GB="$(awk '/MemTotal/{print int($2/1024/1024)}' /proc/meminfo)"
[ "$MEM_GB" -ge 14 ] || warn "This server has only $MEM_GB GB memory. If the AI is slow or fails, run again with MODEL=gemma4:e4b"
command -v ollama >/dev/null || curl -fsSL https://ollama.com/install.sh | sh
systemctl enable --now ollama >/dev/null 2>&1 || true
for _ in $(seq 1 30); do curl -fsS http://127.0.0.1:11434/api/version >/dev/null 2>&1 && break; sleep 1; done
ollama pull "$MODEL"

say "Setting up the service"
cat > "/etc/systemd/system/$SERVICE.service" <<EOF
[Unit]
Description=Review Reply
After=network-online.target ollama.service
Wants=network-online.target

[Service]
Type=simple
User=$APP_USER
WorkingDirectory=$APP_DIR
ExecStart=$NODE_BIN --disable-warning=ExperimentalWarning src/server.js
Restart=always
RestartSec=5
Environment=NODE_ENV=production
NoNewPrivileges=true
ProtectSystem=full
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --now "$SERVICE" >/dev/null 2>&1

say "Setting up https for $DOMAIN"
# Its own file, so other sites on this server keep working.
mkdir -p /etc/caddy/sites
printf '%s {\n\treverse_proxy 127.0.0.1:%s\n}\n' "$DOMAIN" "$PORT" > /etc/caddy/sites/review-reply.caddy
touch /etc/caddy/Caddyfile
grep -q 'import /etc/caddy/sites/\*' /etc/caddy/Caddyfile || printf '\nimport /etc/caddy/sites/*.caddy\n' >> /etc/caddy/Caddyfile
systemctl enable caddy >/dev/null 2>&1
systemctl restart caddy
if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then
  ufw allow 80/tcp >/dev/null
  ufw allow 443/tcp >/dev/null
fi

for _ in $(seq 1 30); do curl -fsS "http://127.0.0.1:$PORT/health" >/dev/null 2>&1 && break; sleep 1; done
curl -fsS "http://127.0.0.1:$PORT/health" >/dev/null 2>&1 || die "The app did not start. See: journalctl -u $SERVICE -n 50"

printf '\n\033[1;32mReview Reply is running.\033[0m\n\n'
echo "  Clients open : https://$DOMAIN"
echo "  Your page    : https://$DOMAIN/admin"
if [ -n "$NEW_PASSWORD" ]; then echo "  Password     : $NEW_PASSWORD   <- write this down"; fi
cat <<EOF

  Next: put your company name and Google keys in $APP_DIR/.env, then run:
    systemctl restart $SERVICE
  Back up $APP_DIR/data and $APP_DIR/.env together. One does not work without the other.
EOF
