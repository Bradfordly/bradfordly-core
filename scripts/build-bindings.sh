#!/usr/bin/env bash
# Builds the release wasm and generates its JavaScript bindings and TypeScript declarations in pkg/.
# Run it from the repo root.
set -euo pipefail

# The CLI's version has to match the wasm-bindgen version the wasm is built with.
needed=$(awk -F '"' '/^name = /{ name = $2 } /^version = "/ && name == "wasm-bindgen" { print $2 }' Cargo.lock)

fail() {
  echo "$1" >&2
  echo "install it: cargo install wasm-bindgen-cli --version $needed --locked" >&2
  exit 1
}

command -v wasm-bindgen >/dev/null || fail "wasm-bindgen is not on PATH; Cargo.lock needs $needed"
found=$(wasm-bindgen --version)
found=${found#wasm-bindgen }
[ "$found" = "$needed" ] || fail "wasm-bindgen is $found, but Cargo.lock needs $needed"

# --target-dir overrides CARGO_TARGET_DIR and cargo config, so the path below is always this build's.
cargo build --release --target wasm32-unknown-unknown --locked --target-dir target
wasm-bindgen --target web --out-dir pkg target/wasm32-unknown-unknown/release/bradfordly_core.wasm
