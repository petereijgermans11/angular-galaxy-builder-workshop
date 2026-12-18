#!/usr/bin/env bash
# Replaces src/app with the reference solution of an assignment.
# Usage: ./scripts/use-solution.sh 07
#        ./scripts/use-solution.sh final
#        ./scripts/use-solution.sh --advanced 00   (start from main solution 24)
#        ./scripts/use-solution.sh --advanced 07   (the advanced continuation)
set -euo pipefail

cd "$(dirname "$0")/.."

solutions_dir=solutions
if [ "${1:-}" = "--advanced" ]; then
  solutions_dir=solutions-advanced
  shift
fi

if [ $# -ne 1 ]; then
  echo "Usage: $0 [--advanced] <assignment number | final>   (for example: $0 07)"
  exit 1
fi

if [ "$1" = "final" ]; then
  source_dir=$(ls -d "$solutions_dir"/*/ | sort | tail -n 1)
  source_dir=${source_dir%/}
else
  source_dir=$(ls -d "$solutions_dir"/"$1"\ -* 2>/dev/null | head -n 1 || true)
fi

if [ -z "${source_dir:-}" ] || [ ! -d "$source_dir/app" ]; then
  echo "No solution found for '$1'. Available solutions:"
  ls "$solutions_dir"
  exit 1
fi

mkdir -p .workshop-backups
backup=$(mktemp -d ".workshop-backups/app-$(date +%Y%m%d-%H%M%S)-XXXXXX")
mv src/app "$backup/app"
cp -R "$source_dir/app" src/app

echo "Copied '$source_dir' to src/app."
echo "Your own work was moved to '$backup/app' (delete it when you no longer need it)."
echo "Continue with your own code: ./scripts/restore-work.sh"
