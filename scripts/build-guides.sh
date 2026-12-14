#!/usr/bin/env bash
# Compile every Typst study guide in guides/src/ into a PDF in guides/,
# plus a dark-mode copy of each in guides/dark/.
#
#   ./scripts/build-guides.sh            build all guides
#   ./scripts/build-guides.sh 02-css     build one guide (name without .typ)
#
# Requires Typst: https://typst.app/open-source/#download
#   macOS:   brew install typst
#   Windows: winget install --id Typst.Typst
#   Linux:   see the link above (or: cargo install typst-cli)

set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
src="$root/guides/src"
out="$root/guides"
mkdir -p "$out/dark"

if ! command -v typst >/dev/null 2>&1; then
  echo "error: typst is not installed. See https://typst.app/open-source/#download" >&2
  exit 1
fi

if [ $# -gt 0 ]; then
  targets=("$src/$1.typ")
else
  # every guide is named NN-topic.typ; template.typ is shared, not a guide
  targets=("$src"/[0-9][0-9]-*.typ)
fi

for file in "${targets[@]}"; do
  [ -f "$file" ] || { echo "error: no such guide: $file" >&2; exit 1; }
  name="$(basename "$file" .typ)"
  echo "building $name.pdf (light and dark)"
  typst compile --root "$src" "$file" "$out/$name.pdf"
  typst compile --root "$src" --input theme=dark "$file" "$out/dark/$name.pdf"
done

echo "done: PDFs are in guides/ and guides/dark/"
