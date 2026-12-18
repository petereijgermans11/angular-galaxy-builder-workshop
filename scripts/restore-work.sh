#!/usr/bin/env bash
# Restores your latest backup, or a named backup, while preserving your current code.
set -euo pipefail

cd "$(dirname "$0")/.."

if [ $# -gt 1 ]; then
  echo "Usage: $0 [--list | backup folder name]"
  exit 1
fi

if [ "${1:-}" = "--list" ]; then
  found=false
  for folder in .workshop-backups/app-*/; do
    if [ -d "$folder/app" ]; then
      basename "$folder"
      found=true
    fi
  done
  if [ "$found" = false ]; then
    echo "No backups found. First use ./scripts/use-solution.sh."
  fi
  exit 0
fi

source_dir=""
if [ $# -eq 1 ]; then
  case "$1" in
    app-*)
      if [[ "$1" != */* ]]; then
        source_dir=".workshop-backups/$1"
      fi
      ;;
  esac
else
  # Sort the backup folders, not their app contents: moving files preserves old modification times.
  while IFS= read -r folder; do
    if [ -d "$folder/app" ]; then
      source_dir="${folder%/}"
      break
    fi
  done < <(ls -dt .workshop-backups/app-*/ 2>/dev/null || true)
fi

if [ -z "$source_dir" ] || [ ! -d "$source_dir/app" ]; then
  echo "Backup not found. Use $0 --list to see available backups."
  exit 1
fi

if [ ! -d src/app ]; then
  echo "src/app is missing. Restore it before running this script."
  exit 1
fi

backup=$(mktemp -d ".workshop-backups/app-$(date +%Y%m%d-%H%M%S)-XXXXXX")
# Finish the copy before touching the current app.
cp -R "$source_dir/app" "$backup/restored-app"
mv src/app "$backup/app"
if ! mv "$backup/restored-app" src/app; then
  mv "$backup/app" src/app
  echo "Restoring failed. Your current code was put back."
  exit 1
fi

echo "Your code from '$source_dir/app' is back in src/app."
echo "The previous code is safe in '$backup/app'."
