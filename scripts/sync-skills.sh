#!/usr/bin/env bash
# Copies the third-party Claude skills this repo uses, unchanged, from their GitHub
# repositories into .claude/skills/. Claude Code loads that folder in every session
# on this repo, cloud sessions included, so the skills need no plugin install.
#
#   scripts/sync-skills.sh
#
# It refreshes every skill in the list below and rewrites THIRD_PARTY_SKILLS.md with
# the commit each one came from. These files become instructions Claude follows:
# read `git diff .claude/skills` before you commit an update.
set -euo pipefail

# name | GitHub repo | skill folder in that repo | license
SKILLS='
astryx|meta/astryx|plugins/astryx/skills/astryx|MIT
hallmark|Nutlope/hallmark|skills/hallmark|MIT
21st-ui|21st-dev/magic-mcp|skills/21st-ui|ISC
hairline-create|lucasmarkes/hairline|skills/hairline-create|MIT
hairline-adopt|lucasmarkes/hairline|skills/hairline-adopt|MIT
unslop|heydamir/unslop|skills/unslop|CC-BY-4.0
'

root=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
dest="$root/.claude/skills"
notice="$root/THIRD_PARTY_SKILLS.md"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

rows=''
while IFS='|' read -r name repo path license; do
  [ -n "$name" ] || continue
  checkout="$tmp/${repo//\//__}"
  if [ ! -d "$checkout" ]; then
    echo "fetching $repo"
    git clone --quiet --depth 1 --filter=blob:none --sparse "https://github.com/$repo" "$checkout"
  fi
  git -C "$checkout" sparse-checkout add "$path"
  src="$checkout/$path"
  [ -f "$src/SKILL.md" ] || { echo "no SKILL.md at $repo/$path" >&2; exit 1; }
  if [ -n "$(find "$src" -type l)" ]; then
    echo "refusing $repo/$path: it contains symlinks" >&2
    exit 1
  fi
  mkdir -p "$dest"
  rm -rf "${dest:?}/$name"
  cp -R "$src" "$dest/$name"
  [ -e "$dest/$name/LICENSE" ] || cp "$checkout/LICENSE" "$dest/$name/LICENSE"
  commit=$(git -C "$checkout" rev-parse HEAD)
  rows+="| \`$name\` | [$repo](https://github.com/$repo/tree/$commit/$path) | \`${commit:0:12}\` | $license |"$'\n'
  echo "  $name <- $repo@${commit:0:12}"
done <<< "$SKILLS"

cat > "$notice" <<EOF
# Third-party Claude skills

\`scripts/sync-skills.sh\` copied these skills unchanged from their upstream
repositories into \`.claude/skills/\`. Each skill folder keeps its upstream
\`LICENSE\` file. Run the script again to update them.

| Skill | Source | Commit | License |
| --- | --- | --- | --- |
${rows}
The unslop skill was created by Damir Sokolovsky ([@heydamir](https://x.com/heydamir))
and is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/);
keep this credit in any copy or adaptation.
EOF
echo "wrote ${notice#"$root"/}"
