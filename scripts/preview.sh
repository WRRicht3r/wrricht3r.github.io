#!/usr/bin/env bash
set -eu

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$repo_root"

preview_port="${JEKYLL_PORT:-4000}"
exec bundle exec jekyll serve --host 127.0.0.1 --port "$preview_port"
