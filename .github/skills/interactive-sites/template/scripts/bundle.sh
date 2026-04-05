#!/usr/bin/env bash
# ── Interactive Site Builder — Bundle to single HTML ──
# Adapts Anthropic's web-artifacts-builder pattern for MS-branded sites.
#
# Usage:
#   bash scripts/bundle.sh                    # Default: base64-embedded logos
#   bash scripts/bundle.sh --no-inline-images # Relative paths (workspace-local)
#
# Output: bundle.html (single self-contained HTML file)

set -euo pipefail
cd "$(dirname "$0")/.."

INLINE_IMAGES=true
OUTPUT_NAME="bundle.html"

for arg in "$@"; do
  case "$arg" in
    --no-inline-images) INLINE_IMAGES=false ;;
    *) echo "Unknown argument: $arg"; exit 1 ;;
  esac
done

echo "🔨 Step 1: Building with Vite..."
npm run build

echo "📦 Step 2: Bundling with Parcel + html-inline..."

# Create .parcelrc if it doesn't exist
if [ ! -f .parcelrc ]; then
  cat > .parcelrc << 'EOF'
{
  "extends": "@parcel/config-default"
}
EOF
fi

# Inline images as base64 if flag is set
if [ "$INLINE_IMAGES" = true ]; then
  echo "🖼️  Step 2a: Converting logos to base64 data URIs..."
  # Find all img src references in dist/ HTML and replace with base64
  for img in dist/assets/*.png dist/assets/*.jpg dist/assets/*.svg 2>/dev/null; do
    if [ -f "$img" ]; then
      BASENAME=$(basename "$img")
      MIME=$(file --mime-type -b "$img")
      B64=$(base64 < "$img" | tr -d '\n')
      # Replace references in HTML/JS files
      find dist/ -type f \( -name "*.html" -o -name "*.js" \) -exec \
        sed -i '' "s|[^\"]*${BASENAME}|data:${MIME};base64,${B64}|g" {} + 2>/dev/null || true
    fi
  done
fi

echo "📄 Step 3: Inlining all assets into single HTML..."
npx html-inline -i dist/index.html -o "$OUTPUT_NAME" 2>/dev/null || {
  echo "⚠️  html-inline failed, falling back to dist/index.html"
  cp dist/index.html "$OUTPUT_NAME"
}

SIZE=$(wc -c < "$OUTPUT_NAME" | tr -d ' ')
SIZE_KB=$((SIZE / 1024))

echo ""
echo "✅ Bundle complete: ${OUTPUT_NAME} (${SIZE_KB}KB)"
echo ""
echo "To copy to output directory:"
echo "  cp ${OUTPUT_NAME} ../../output/html/\$(date +%Y-%m-%d)_site.html"
