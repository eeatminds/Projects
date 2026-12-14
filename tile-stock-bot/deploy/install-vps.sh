#!/usr/bin/env bash
# Install or update the Tile Stock Bot on an Ubuntu/Debian VPS (for example Hostinger KVM 1).
#
# Run as root (Hostinger: hPanel -> VPS -> Browser terminal):
#   curl -fsSL https://raw.githubusercontent.com/eeatminds/Projects/main/tile-stock-bot/deploy/install-vps.sh | bash
#
# Options, written before "bash":
#   REF=<branch or version>   code to install: a branch (default: main) or a version code like 335ccce
#   DOMAIN=stock.example.com  serve the admin page on https://stock.example.com
#                             (first point the domain's A record to this server's IP)
#
# Running it again updates the code. Your data, password and WhatsApp link are kept.
set -euo pipefail
trap 'printf "\n\033[1;31mERROR: the installer stopped at line %s. Send this screen to your developer.\033[0m\n" "$LINENO" >&2' ERR

REPO="eeatminds/Projects"
REF="${REF:-main}"
DOMAIN="${DOMAIN:-}"
APP_DIR="${APP_DIR:-/opt/tile-stock-bot}"
SERVICE="tile-stock-bot"
APP_USER="stockbot"
PORT=3000

say() { printf '\n\033[1;34m==> %s\033[0m\n' "$*"; }
warn() { printf '\033[1;33m%s\033[0m\n' "$*"; }
die() { printf '\n\033[1;31mERROR: %s\033[0m\n' "$*" >&2; exit 1; }

[ "$(id -u)" -eq 0 ] || die "Run this as root (the Hostinger browser terminal logs you in as root)."
command -v apt-get >/dev/null || die "This needs Ubuntu or Debian. Choose the plain 'Ubuntu 24.04' template for the VPS."

say "Installing system packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq curl ca-certificates unzip >/dev/null

node_major() { if command -v node >/dev/null; then node -p 'process.versions.node.split(".")[0]'; else echo 0; fi; }
if [ "$(node_major)" -lt 22 ]; then
  say "Installing Node.js 22"
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash - >/dev/null
  apt-get install -y -qq nodejs >/dev/null
fi
NODE_BIN="$(command -v node)"
echo "Node.js $(node -v)"

say "Downloading the bot (version: $REF)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
# REF can be a branch name or a version (commit) code such as 335ccce, to go back to an older version.
curl -fsSL "https://codeload.github.com/$REPO/zip/refs/heads/$REF" -o "$TMP/src.zip" 2>/dev/null \
  || curl -fsSL "https://codeload.github.com/$REPO/zip/$REF" -o "$TMP/src.zip" \
  || die "Could not download '$REF' from github.com/$REPO."
unzip -q "$TMP/src.zip" -d "$TMP"
SRC="$(find "$TMP" -mindepth 2 -maxdepth 2 -type d -name tile-stock-bot | head -1)"
[ -n "$SRC" ] || die "The download has no tile-stock-bot folder."

id "$APP_USER" >/dev/null 2>&1 || useradd --system --home-dir "$APP_DIR" --shell /usr/sbin/nologin "$APP_USER"
mkdir -p "$APP_DIR"
if systemctl is-active --quiet "$SERVICE" 2>/dev/null; then systemctl stop "$SERVICE"; fi
# Replace the code but keep data/ (database + WhatsApp login) and .env (password, settings).
find "$APP_DIR" -mindepth 1 -maxdepth 1 ! -name data ! -name .env -exec rm -rf {} +
cp -a "$SRC/." "$APP_DIR/"
rm -f "$APP_DIR/Start-Stock-Bot.bat"
cd "$APP_DIR"

say "Installing packages (1-2 minutes)"
npm_config_update_notifier=false npm ci --omit=dev --no-audit --no-fund --loglevel=error

NEW_PASSWORD=""
if [ ! -f .env ]; then
  NEW_PASSWORD="$(tr -dc 'A-Za-z0-9' </dev/urandom | head -c 16 || true)"
  cp .env.example .env
  sed -i "s/^ADMIN_PASSWORD=.*/ADMIN_PASSWORD=$NEW_PASSWORD/" .env
fi
set_env() { # set_env KEY VALUE: replace "KEY=..." or "# KEY=...", else append
  if grep -qE "^#? *$1=" .env; then sed -i -E "s|^#? *$1=.*|$1=$2|" .env; else printf '%s=%s\n' "$1" "$2" >> .env; fi
}
SERVER_IP="$( (ip -4 route get 1.1.1.1 2>/dev/null || true) | awk '{for (i = 1; i <= NF; i++) if ($i == "src") print $(i + 1)}' | head -1)"
[ -n "$SERVER_IP" ] || SERVER_IP="$( (hostname -I 2>/dev/null || true) | awk '{print $1}')"
[ -n "$SERVER_IP" ] || SERVER_IP="YOUR-SERVER-IP"
if [ -n "$DOMAIN" ]; then
  set_env HOST 127.0.0.1 # only Caddy (HTTPS) talks to the app
  set_env PUBLIC_URL "https://$DOMAIN"
  ADMIN_URL="https://$DOMAIN"
else
  set_env HOST 0.0.0.0
  set_env PUBLIC_URL "http://$SERVER_IP:$PORT"
  ADMIN_URL="http://$SERVER_IP:$PORT"
fi
set_env PORT "$PORT"
mkdir -p data
chown -R "$APP_USER:$APP_USER" "$APP_DIR"
chmod 600 .env

say "Setting up the service (starts on boot, restarts if it stops)"
cat > "/etc/systemd/system/$SERVICE.service" <<EOF
[Unit]
Description=Tile Stock Bot (WhatsApp stock replies)
After=network-online.target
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

if [ -n "$DOMAIN" ]; then
  say "Setting up HTTPS for $DOMAIN"
  RESOLVED="$( (getent ahostsv4 "$DOMAIN" || true) | awk 'NR==1{print $1}')"
  if [ "$RESOLVED" != "$SERVER_IP" ]; then
    warn "Note: $DOMAIN points to '${RESOLVED:-nothing}', not this server ($SERVER_IP)."
    warn "Add a DNS A record: $DOMAIN -> $SERVER_IP. HTTPS starts working a few minutes after that."
  fi
  apt-get install -y -qq caddy >/dev/null
  [ -f /etc/caddy/Caddyfile ] && cp /etc/caddy/Caddyfile "/etc/caddy/Caddyfile.bak.$(date +%s)"
  printf '%s {\n\treverse_proxy 127.0.0.1:%s\n}\n' "$DOMAIN" "$PORT" > /etc/caddy/Caddyfile
  systemctl enable caddy >/dev/null 2>&1
  systemctl restart caddy
fi

if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then
  if [ -n "$DOMAIN" ]; then ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; else ufw allow "$PORT/tcp" >/dev/null; fi
fi

say "Checking that it started"
for _ in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:$PORT/health" >/dev/null 2>&1; then break; fi
  sleep 1
done
curl -fsS "http://127.0.0.1:$PORT/health" >/dev/null 2>&1 \
  || die "The bot did not start. See the log with: journalctl -u $SERVICE -n 50"

printf '\n\033[1;32m✅ The stock bot is running 24x7.\033[0m\n\n'
echo "  Admin page : $ADMIN_URL"
if [ -n "$NEW_PASSWORD" ]; then
  echo "  Password   : $NEW_PASSWORD     <- write this down"
else
  echo "  Password   : unchanged (it is in $APP_DIR/.env)"
fi
cat <<EOF

  Next: open the admin page, log in, go to WhatsApp and scan the QR code
  with the shop phone (WhatsApp Business -> Linked devices -> Link a device).

  Useful commands:
    systemctl status $SERVICE       is it running?
    journalctl -u $SERVICE -f       live log (Ctrl+C to leave)
    systemctl restart $SERVICE      restart
    nano $APP_DIR/.env              change password / settings, then restart

  To update later, run the same install command again.
EOF
[ -z "$DOMAIN" ] && warn "
  Tip: the admin page is plain http. For https, point a domain (e.g. stock.yourdomain.com)
  to $SERVER_IP and run the install command again with DOMAIN=stock.yourdomain.com"
exit 0
