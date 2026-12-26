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
