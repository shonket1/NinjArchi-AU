#!/usr/bin/env bash
set -euo pipefail

# bump-version.sh — Update all NinjaArchi version strings in one go.
# Usage: ./scripts/bump-version.sh 2.14.0

NEW_VERSION="${1:-}"

# ── Validate input ──────────────────────────────────────────────────────────

if [[ -z "$NEW_VERSION" ]]; then
  echo "Usage: $0 <version>"
  echo "Example: $0 2.14.0"
  exit 1
fi

if ! [[ "$NEW_VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "Error: Version must be semver (X.Y.Z), got: $NEW_VERSION"
  exit 1
fi

# ── Must run from repo root ─────────────────────────────────────────────────

if [[ ! -f VERSION ]] || [[ ! -d ninjarchi-claude ]]; then
  echo "Error: Must be run from the ninjarchi repo root."
  exit 1
fi

OLD_VERSION=$(cat VERSION)
echo "Bumping version: $OLD_VERSION → $NEW_VERSION"
echo ""

UPDATED=0

update_file() {
  local file="$1"
  local label="$2"
  printf "  %-50s " "$file"
  echo "✓ $label"
  UPDATED=$((UPDATED + 1))
}

# ── 1. VERSION (plain text) ────────────────────────────────────────────────

echo "$NEW_VERSION" > VERSION
update_file "VERSION" "overwrite"

# ── 2. pyproject.toml ──────────────────────────────────────────────────────

sed -i -E "s/^version = \"[0-9]+\.[0-9]+\.[0-9]+\"/version = \"$NEW_VERSION\"/" pyproject.toml
update_file "pyproject.toml" "version field"

# ── 3. README.md (2 occurrences: badge-style link with version in text and URL) ──

sed -i -E "s/\[v[0-9]+\.[0-9]+\.[0-9]+\]\(https:\/\/github\.com\/shonket1\/ninjarchi\/releases\/tag\/v[0-9]+\.[0-9]+\.[0-9]+\)/[v$NEW_VERSION](https:\/\/github.com\/shonket1\/ninjarchi\/releases\/tag\/v$NEW_VERSION)/g" README.md
update_file "README.md" "release links (2 occurrences)"

# ── 4. docs/README.md ──────────────────────────────────────────────────────

sed -i -E "s/\*\*NinjaArchi Version\*\*: [0-9]+\.[0-9]+\.[0-9]+/**NinjaArchi Version**: $NEW_VERSION/" docs/README.md
update_file "docs/README.md" "footer version"

# ── 5. docs/index.html (version + month) ───────────────────────────────────

MONTH_YEAR=$(date +"%B %Y")
sed -i -E "s/Version [0-9]+\.[0-9]+\.[0-9]+ - [A-Za-z]+ [0-9]{4}/Version $NEW_VERSION - $MONTH_YEAR/" docs/index.html
update_file "docs/index.html" "version + date → $MONTH_YEAR"

# ── 6. ninjarchi-claude/VERSION ───────────────────────────────────────────────

echo "$NEW_VERSION" > ninjarchi-claude/VERSION
update_file "ninjarchi-claude/VERSION" "overwrite"

# ── 7. ninjarchi-claude/.claude-plugin/plugin.json ────────────────────────────

jq --arg v "$NEW_VERSION" '.version = $v' ninjarchi-claude/.claude-plugin/plugin.json > ninjarchi-claude/.claude-plugin/plugin.json.tmp
mv ninjarchi-claude/.claude-plugin/plugin.json.tmp ninjarchi-claude/.claude-plugin/plugin.json
update_file "ninjarchi-claude/.claude-plugin/plugin.json" ".version"

# ── 8. .claude-plugin/marketplace.json (plugins[0].version only) ───────────

jq --arg v "$NEW_VERSION" '.plugins[0].version = $v' .claude-plugin/marketplace.json > .claude-plugin/marketplace.json.tmp
mv .claude-plugin/marketplace.json.tmp .claude-plugin/marketplace.json
update_file ".claude-plugin/marketplace.json" ".plugins[0].version (metadata.version unchanged)"

# ── 9. ninjarchi-gemini/VERSION ───────────────────────────────────────────────

echo "$NEW_VERSION" > ninjarchi-gemini/VERSION
update_file "ninjarchi-gemini/VERSION" "overwrite"

# ── 10. ninjarchi-gemini/gemini-extension.json ────────────────────────────────

jq --arg v "$NEW_VERSION" '.version = $v' ninjarchi-gemini/gemini-extension.json > ninjarchi-gemini/gemini-extension.json.tmp
mv ninjarchi-gemini/gemini-extension.json.tmp ninjarchi-gemini/gemini-extension.json
update_file "ninjarchi-gemini/gemini-extension.json" ".version"

# ── 11. ninjarchi-opencode/VERSION ────────────────────────────────────────────

echo "$NEW_VERSION" > ninjarchi-opencode/VERSION
update_file "ninjarchi-opencode/VERSION" "overwrite"

# ── 12. ninjarchi-codex/VERSION ──────────────────────────────────────────────

echo "$NEW_VERSION" > ninjarchi-codex/VERSION
update_file "ninjarchi-codex/VERSION" "overwrite"

# ── 13. ninjarchi-copilot/VERSION ─────────────────────────────────────────────

echo "$NEW_VERSION" > ninjarchi-copilot/VERSION
update_file "ninjarchi-copilot/VERSION" "overwrite"

# ── 14. ninjarchi-paperclip/VERSION ──────────────────────────────────────────

echo "$NEW_VERSION" > ninjarchi-paperclip/VERSION
update_file "ninjarchi-paperclip/VERSION" "overwrite"

# ── 15. ninjarchi-paperclip/package.json ─────────────────────────────────────

if [[ -f ninjarchi-paperclip/package.json ]]; then
  jq --arg v "$NEW_VERSION" '.version = $v' ninjarchi-paperclip/package.json > ninjarchi-paperclip/package.json.tmp
  mv ninjarchi-paperclip/package.json.tmp ninjarchi-paperclip/package.json
  update_file "ninjarchi-paperclip/package.json" ".version"
fi

# ── Summary ─────────────────────────────────────────────────────────────────

echo ""
echo "Updated $UPDATED files."
echo ""

# Verification
echo "── Verification ──"
echo ""
echo "VERSION files:"
grep -H "$NEW_VERSION" VERSION ninjarchi-claude/VERSION ninjarchi-gemini/VERSION ninjarchi-opencode/VERSION ninjarchi-codex/VERSION ninjarchi-copilot/VERSION ninjarchi-paperclip/VERSION
echo ""
echo "pyproject.toml:"
grep "^version" pyproject.toml
echo ""
echo "plugin.json:"
jq -r '.version' ninjarchi-claude/.claude-plugin/plugin.json
echo ""
echo "marketplace.json:"
echo "  plugins[0].version: $(jq -r '.plugins[0].version' .claude-plugin/marketplace.json)"
echo "  metadata.version:   $(jq -r '.metadata.version' .claude-plugin/marketplace.json)  (should be 1.0.0)"
echo ""

# Lint check
echo "── Lint ──"
echo ""
if npx markdownlint-cli2 "**/*.md" 2>&1; then
  echo "  ✓ No lint errors"
else
  echo ""
  echo "  ⚠ Lint errors found — fix before committing"
fi
echo ""

# Reminders
echo "── Reminders ──"
echo ""
echo "  CHANGELOG.md              — Add release notes manually"
echo "  ninjarchi-claude/CHANGELOG.md — Add release notes manually"
echo ""
echo "Done."
