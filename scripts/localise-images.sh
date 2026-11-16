#!/usr/bin/env bash
# Downloads the logo and product photos from the old AbuCart storage into ./images
# and rewrites index.html to use the local copies. Run once from the repo root:
#   bash scripts/localise-images.sh
set -euo pipefail
BASE="https://arstplscqznfxkbfeoae.supabase.co/storage/v1/object/public/store-assets/831ef2f3-9f49-41ed-bbc9-24de2e951c57"
mkdir -p images/products
curl -fsSL "$BASE/logos/1782569003851.jpg" -o images/logo.jpg
for id in $(grep -oE 'img:"[a-z0-9-]+"' index.html | cut -d'"' -f2); do
  curl -fsSL "$BASE/products/$id.webp" -o "images/products/$id.webp" && echo "ok $id"
done
sed -i.bak \
  -e "s#$BASE/logos/1782569003851.jpg#images/logo.jpg#g" \
  -e "s#$BASE/products/#images/products/#g" index.html
rm -f index.html.bak
echo "Done. Commit the images folder and index.html."
