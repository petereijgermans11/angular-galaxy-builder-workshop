#!/usr/bin/env bash
# Replaces src/app with the reference solution of an assignment.
# Usage: ./scripts/use-solution.sh 07
#        ./scripts/use-solution.sh final
set -euo pipefail

cd "$(dirname "$0")/.."

if [ $# -ne 1 ]; then
  echo "Usage: $0 <assignment number | final>   (for example: $0 07)"
  exit 1
fi

if [ "$1" = "final" ]; then
  source_dir=$(ls -d solutions/*/ | sort | tail -n 1)
  source_dir=${source_dir%/}
else
  source_dir=$(ls -d solutions/"$1"\ -* 2>/dev/null | head -n 1 || true)
fi

if [ -z "${source_dir:-}" ] || [ ! -d "$source_dir/app" ]; then
  echo "No solution found for '$1'. Available solutions:"
  ls solutions
  exit 1
fi

backup="src/app.backup-$(date +%Y%m%d-%H%M%S)"
mv src/app "$backup"
cp -R "$source_dir/app" src/app

echo "Copied '$source_dir' to src/app."
echo "Your own work was moved to '$backup' (delete it when you no longer need it)."
