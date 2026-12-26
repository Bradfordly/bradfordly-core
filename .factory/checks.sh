#!/usr/bin/env bash
# Proves a branch is good. Runs from the job's worktree; all paths are relative to it.
set -euo pipefail

if [ ! -f Cargo.toml ]; then
  # Until the crate exists there is nothing to build, but Rust code without a manifest is a mistake.
  if [ -n "$(git ls-files -co --exclude-standard -- '*.rs')" ]; then
    echo "found Rust sources but no Cargo.toml at the repo root" >&2
    exit 1
  fi
  echo "checks passed (no crate yet)"
  exit 0
fi

# --locked fails when Cargo.lock is missing or stale, so it must be committed.
cargo fmt --all --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked
cargo build --workspace --release --target wasm32-unknown-unknown --locked

echo "checks passed"
