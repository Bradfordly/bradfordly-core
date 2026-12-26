# bradfordly-core
Core WAsm module for bradfordly.com

## Build

You need a stable [Rust toolchain](https://rustup.rs) with the WebAssembly target:

```sh
rustup target add wasm32-unknown-unknown
```

Build from the repo root:

```sh
cargo build --release --target wasm32-unknown-unknown
```

The module is written to `target/wasm32-unknown-unknown/release/bradfordly_core.wasm`.

## Test

The tests run natively, without the WebAssembly target:

```sh
cargo test
```

## CI

GitHub Actions runs two jobs on every pull request against `main` and every push to `main`:

- `checks` runs `.factory/checks.sh`: formatting, Clippy, the tests and the WebAssembly release build.
- `audit` scans `Cargo.lock` against the [RustSec](https://rustsec.org) database and fails on a known vulnerability.

Run the same checks from the repo root:

```sh
bash .factory/checks.sh
```

```sh
cargo install cargo-audit --version 0.23.0 --locked
cargo audit
```

CI pins its Rust version in [`.github/workflows/ci.yml`](.github/workflows/ci.yml).
