#!/usr/bin/env bash
# Régénère les bundles CSS/JS à partir des sources, dans l'ordre exact des pages.
# - CSS : les url() relatifs sont réécrits en ../ (les bundles vivent dans assets/)
# - Minification : csso (CSS) et terser (JS) via npx (node requis)
# Usage : ./build-bundles.sh  (puis bumper ?v= dans les HTML si besoin)
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p assets
rewrite_urls(){ python3 - "$1" <<'PY'
import re, sys
p = sys.argv[1]
t = open(p).read()
t = re.sub(r"url\((['\"]?)([A-Za-z0-9_.-]+\.(?:webp|png|jpe?g|svg|woff2?))\1\)", r"url(\1../\2\1)", t)
open(p, 'w').write(t)
PY
}
cat_css(){ local out="$1"; shift; : > "$out"; for f in "$@"; do cat "$f" >> "$out"; printf '\n' >> "$out"; done; rewrite_urls "$out"; npx --yes csso-cli "$out" --output "$out.tmp" && mv "$out.tmp" "$out"; }
cat_js(){ local out="$1"; shift; : > "$out"; for f in "$@"; do cat "$f" >> "$out"; printf ';\n' >> "$out"; done; npx --yes terser "$out" -o "$out.tmp" -c -m && mv "$out.tmp" "$out"; }
cat_css assets/home.css orbital/base.css
cat_js assets/home.js language.js script.js extra-motion.js immersion-plus.js hover-space.js mobile-menu.js contact-extra.js touch-feedback.js
cat_css assets/detail.css style.css story-wow.css extra-motion.css immersive-sections.css section-motion.css hover-space.css continuity-v2.css detail-pages.css
cat_js assets/detail.js language.js detail-pages.js academic-effects.js story-wow.js extra-motion.js immersive-sections.js section-motion.js hover-space.js continuity-v2.js
cat_css assets/media.css style.css detail-pages.css media-indexer.css media-demo.css media-demo-app.css
cat_js assets/media.js language.js detail-pages.js media-demo-app.js

# Append the self-contained animation modules without transforming GLSL
# or newer CSS syntax. Their image URLs are already relative to assets/.
append_module() {
  local target="$1"
  shift
  for module in "$@"; do
    printf '\n' >> "$target"
    cat "$module" >> "$target"
  done
}
append_module assets/home.css orbital/arrival.css orbital/journey.css orbital/sunrise.css
# Card input and styles must work even when the optional panorama is still loading.
append_module assets/home.css orbital/skill-cards.css
append_module assets/home.js orbital/skill-cards.js orbital/arrival.js orbital/journey.js
for page in detail media; do
  append_module "assets/$page.css" orbital/details.css
  append_module "assets/$page.js" orbital/details.js
done
for page in home detail media; do
  append_module "assets/$page.css" orbital/page-entry.css orbital/language-orbit.css
  append_module "assets/$page.js" orbital/language-orbit.js
done
echo "Bundles régénérés dans assets/."
