#!/usr/bin/env bash
# Readable installer. Puts the skill where Claude Code, Codex, Cursor, Gemini CLI,
# OpenCode and other agents look for skills, and adds the Claude Code output style.
#   curl -fsSL https://raw.githubusercontent.com/neerajbhargav/readable/main/install.sh | bash
#   ... | bash -s -- --default     also make readable Claude Code's default output style
set -euo pipefail
REPO="neerajbhargav/readable"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
curl -fsSL "https://github.com/$REPO/archive/refs/heads/main.tar.gz" | tar -xz -C "$TMP"
SRC="$TMP/readable-main"

for D in "$HOME/.agents/skills" "$HOME/.claude/skills"; do
  mkdir -p "$D"
  rm -rf "$D/readable"
  cp -R "$SRC/skills/readable" "$D/readable"
  echo "skill        $D/readable"
done

mkdir -p "$HOME/.claude/output-styles"
sed '/^force-for-plugin:/d' "$SRC/output-styles/readable.md" > "$HOME/.claude/output-styles/readable.md"
echo "output style $HOME/.claude/output-styles/readable.md"

if [ "${1:-}" = "--default" ]; then
  SETTINGS="$HOME/.claude/settings.json"
  [ -f "$SETTINGS" ] || echo '{}' > "$SETTINGS"
  cp "$SETTINGS" "$SETTINGS.bak"
  if command -v python3 >/dev/null; then
    python3 -c 'import json,sys; p=sys.argv[1]; d=json.load(open(p)); d["outputStyle"]="readable"; open(p,"w").write(json.dumps(d,indent=2)+"\n")' "$SETTINGS"
  elif command -v node >/dev/null; then
    node -e 'const f=require("fs"),p=process.argv[1],d=JSON.parse(f.readFileSync(p,"utf8"));d.outputStyle="readable";f.writeFileSync(p,JSON.stringify(d,null,2)+"\n")' "$SETTINGS"
  else
    echo "Need python3 or node to edit $SETTINGS; add \"outputStyle\": \"readable\" yourself."; exit 1
  fi
  echo "default      outputStyle = readable in $SETTINGS (backup at $SETTINGS.bak)"
else
  echo "Turn it on for every Claude Code reply: /output-style readable"
fi
echo "Other agents: add \"Follow the readable skill for every reply.\" to AGENTS.md, GEMINI.md or your Cursor rules."
