import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFile, cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);

// Runs the build in a directory holding only Cargo.lock, with only the system tools and
// stub commands on PATH. Returns its result and the files it left there. The stub cargo
// reports that it ran, so a test can tell that the build stopped before it.
async function runBuild(t, stubs = {}) {
  const dir = await mkdtemp(join(tmpdir(), "bindings-"));
  t.after(() => rm(dir, { recursive: true }));
  const bin = join(dir, "bin");
  const cwd = join(dir, "repo");
  await mkdir(bin);
  await mkdir(cwd);
  await copyFile(new URL("Cargo.lock", root), join(cwd, "Cargo.lock"));
  for (const [name, body] of Object.entries({ cargo: 'echo "cargo was run"', ...stubs })) {
    await writeFile(join(bin, name), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
  }

  const script = fileURLToPath(new URL("scripts/build-bindings.sh", root));
  const { status, stdout, stderr } = spawnSync("/bin/bash", [script], {
    cwd,
    encoding: "utf8",
    env: { PATH: `${bin}:/usr/bin:/bin` },
  });
  return { status, stdout, stderr, files: await readdir(cwd) };
}

test("version() returns the version in Cargo.toml", async () => {
  const manifest = await readFile(new URL("Cargo.toml", root), "utf8");
  const [, expected] = manifest.match(/^version = "(.+)"$/m);

  const { default: init, version } = await import(new URL("pkg/bradfordly_core.js", root));
  await init({ module_or_path: await readFile(new URL("pkg/bradfordly_core_bg.wasm", root)) });

  assert.equal(version(), expected);
});

test("the build stops before cargo when wasm-bindgen is missing", async (t) => {
  const { status, stdout, stderr, files } = await runBuild(t);

  assert.notEqual(status, 0);
  assert.match(stderr, /wasm-bindgen is not on PATH/);
  assert.match(stderr, /cargo install wasm-bindgen-cli --version 0\.2\.131 --locked/);
  assert.doesNotMatch(stdout, /cargo was run/);
  assert.deepEqual(files, ["Cargo.lock"]);
});

test("the build stops before cargo when wasm-bindgen is the wrong version", async (t) => {
  const { status, stdout, stderr, files } = await runBuild(t, {
    "wasm-bindgen": 'echo "wasm-bindgen 0.2.130"',
  });

  assert.notEqual(status, 0);
  assert.match(stderr, /wasm-bindgen is 0\.2\.130, but Cargo\.lock needs 0\.2\.131/);
  assert.match(stderr, /cargo install wasm-bindgen-cli --version 0\.2\.131 --locked/);
  assert.doesNotMatch(stdout, /cargo was run/);
  assert.deepEqual(files, ["Cargo.lock"]);
});

test("the build works when CARGO_TARGET_DIR points somewhere else", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "bindings-"));
  t.after(() => rm(dir, { recursive: true }));
  const cwd = join(dir, "repo");
  for (const path of ["Cargo.toml", "Cargo.lock", "src"]) {
    await cp(new URL(path, root), join(cwd, path), { recursive: true });
  }

  const script = fileURLToPath(new URL("scripts/build-bindings.sh", root));
  const { status, stderr } = spawnSync("/bin/bash", [script], {
    cwd,
    encoding: "utf8",
    env: { ...process.env, CARGO_TARGET_DIR: join(dir, "elsewhere") },
  });

  assert.equal(status, 0, stderr);
  assert.ok((await readdir(join(cwd, "pkg"))).includes("bradfordly_core_bg.wasm"));
});
