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

## JavaScript bindings

Install the `wasm-bindgen` CLI. Its version must match the `wasm-bindgen` version in `Cargo.lock`; the build stops with the right install command when it doesn't:

```sh
cargo install wasm-bindgen-cli --version 0.2.131 --locked
```

Build the release module and its bindings from the repo root:

```sh
bash scripts/build-bindings.sh
```

The JavaScript module, its TypeScript declarations and the `.wasm` file are written to `pkg/`, which git ignores. Serve that directory and import the module in the browser. Await `init()`, which loads the `.wasm` file, before calling `version()`:

```html
<script type="module">
  import init, { version } from "./pkg/bradfordly_core.js";

  await init();
  console.log(version());
</script>
```

## Test

The Rust tests run natively, without the WebAssembly target:

```sh
cargo test
```

The bindings tests need Node 22.7 or later. Build the bindings first, then run them from the repo root:

```sh
node --test tests/bindings.test.mjs
```

## CI

GitHub Actions runs three jobs on every pull request against `main` and every push to `main`:

- `checks` runs `.factory/checks.sh`: formatting, Clippy, the Rust tests and the WebAssembly release build.
- `audit` scans `Cargo.lock` against the [RustSec](https://rustsec.org) database and fails on a known vulnerability.
- `bindings` installs the `wasm-bindgen` CLI, builds the JavaScript bindings and runs their tests.

Run the same checks from the repo root:

```sh
bash .factory/checks.sh
```

```sh
cargo install cargo-audit --version 0.23.0 --locked
cargo audit
```

```sh
bash scripts/build-bindings.sh
node --test tests/bindings.test.mjs
```

CI pins its Rust version in [`.github/workflows/ci.yml`](.github/workflows/ci.yml).
