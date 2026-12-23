# Installation and Building

[← Documentation Index](../README.md) | [Next: Quickstart: JavaScript →](quickstart-javascript.md)

This guide covers cloning **GodotJS**, compiling the Godot 3.x editor and Linux export templates with the QuickJS-ng module, and running the automated test suite.

For general Godot 3.x X11 build dependencies, see the official [Godot 3.6 Compiling for X11](https://docs.godotengine.org/en/3.6/development/compiling/compiling_for_x11.html) documentation.

---

## Downloading Prebuilt Releases

Prebuilt **GodotJS Editors** and **Export Templates (`.tpz`)** are published on [GitHub Releases](https://github.com/IsmaCortGtz/godot-js/releases) using the tag format `<major>.<minor>.<patch>-<build>` (for example, `3.6.3-1`, `3.6.3-2`, or `3.7.0-1`).

### Supported Engine Branches

The `3.6`–`3.0` branches in [`IsmaCortGtz/godot-js-engine`](https://github.com/IsmaCortGtz/godot-js-engine) are based directly on Godot's latest official `*-stable` tags, while `3.x` tracks `3.7.dev`:

| Branch | Base Godot Version | `VERSION_FULL_CONFIG` |
|---|---|---|
| `3.x` | `3.7.dev` | `3.7.dev` |
| `3.6` | `3.6.3-stable` | `3.6.3.stable` |
| `3.5` | `3.5.3-stable` | `3.5.3.stable` |
| `3.4` | `3.4.5-stable` | `3.4.5.stable` |
| `3.3` | `3.3.4-stable` | `3.3.4.stable` |
| `3.2` | `3.2.3-stable` | `3.2.3.stable` |
| `3.1` | `3.1.2-stable` | `3.1.2.stable` |
| `3.0` | `3.0.6-stable` | `3.0.6.stable` |

### Installing Export Templates from a `.tpz` Archive

1. Download `GodotJS_v<version>_export_templates.tpz` matching your editor version from [GitHub Releases](https://github.com/IsmaCortGtz/godot-js/releases).
2. Open the GodotJS Editor.
3. Navigate to **Editor → Manage Export Templates… → Install from File** and select the downloaded `.tpz`.

> **Note:** Stock Godot 3.x only fetches download mirrors from `https://godotengine.org/mirrorlist/<version>.json`, so GitHub Release URLs cannot be added directly to the mirror dropdown. Always use **Install from File**.

### Building with GitHub Actions

Run either workflow from the **Actions** tab of `IsmaCortGtz/godot-js` and pick the target `engine_branch` (`3.x`, `3.6`–`3.0`):

- **Build Editor** (`.github/workflows/build-editor.yml`) — Compiles Linux, Windows, and macOS editors, runs the JS/TS test suite on Linux, and publishes a release with `SHA512-SUMS.txt`.
- **Build Export Templates** (`.github/workflows/build-templates.yml`) — Compiles debug + release templates (Linux, Windows, macOS, Web/HTML5, and optional Android), packages them into a `.tpz` archive containing `templates/version.txt`, and publishes a release.

---

## Prerequisites

- **Compiler:** `gcc`/`g++` or `clang`
- **Build tools:** `python3` and `scons` (e.g., `pipx install scons`)
- **Linker (recommended):** `gold` (`binutils`) — lowers peak RAM usage during linking
- **System libraries:** Standard X11, OpenGL, ALSA, FreeType, and udev development packages for Godot 3.x

> **Low-RAM Tip:** On machines with ~8 GiB RAM, always pass `debug_symbols=no linker=gold -j4` to SCons to avoid out-of-memory kills during linking.

---

## Submodule Workflow

The Godot engine source (with `modules/javascript/` and `thirdparty/quickjs/`) lives in the `godot-js-engine/` Git submodule on branch `3.x` ([`IsmaCortGtz/godot-js-engine`](https://github.com/IsmaCortGtz/godot-js-engine)).

### Cloning

```bash
git clone --recurse-submodules git@github.com:IsmaCortGtz/godot-js.git
cd godot-js
```

If you already cloned without `--recurse-submodules`:

```bash
git submodule update --init --recursive
```

### Pointing the Submodule to Your Own Fork

By default `.gitmodules` points to `git@github.com:IsmaCortGtz/godot-js-engine.git` on branch `3.x`. To use your own fork on GitHub:

```bash
git submodule set-url godot-js-engine git@github.com:<your-user>/godot-js-engine.git
git submodule sync
```

### Committing Engine Changes vs. Root Changes

- Engine/module changes belong inside `godot-js-engine/` (commit on branch `3.x`).
- Docs, demos, and examples belong in the root `GodotJS` repository.
- After committing in `godot-js-engine/`, update the submodule pointer in the root repo:

```bash
git add godot-js-engine
git commit -m "Update godot-js-engine submodule"
```

---

## Building the Editor (Linux x86_64)

```bash
cd godot-js-engine
scons platform=x11 target=release_debug tools=yes debug_symbols=no linker=gold -j4
```

Output binary: `godot-js-engine/bin/godot.x11.opt.tools.64`

---

## Building Export Templates (Linux x86_64)

Export templates compile the QuickJS runtime and `TSTranspiler` **without** editor plugins, keeping binaries lean:

```bash
cd godot-js-engine

# Debug export template
scons platform=x11 target=release_debug tools=no debug_symbols=no linker=gold -j4

# Release export template
scons platform=x11 target=release tools=no debug_symbols=no linker=gold -j4
```

Output binaries:
- `godot-js-engine/bin/godot.x11.opt.debug.64`
- `godot-js-engine/bin/godot.x11.opt.64`

### Installing Templates for the Editor

Copy the compiled templates into Godot's versioned templates directory so **Project → Export** finds them automatically:

```bash
mkdir -p ~/.local/share/godot/templates/3.7.dev
cp bin/godot.x11.opt.debug.64 ~/.local/share/godot/templates/3.7.dev/linux_x11_64_debug
cp bin/godot.x11.opt.64 ~/.local/share/godot/templates/3.7.dev/linux_x11_64_release
chmod +x ~/.local/share/godot/templates/3.7.dev/linux_x11_64_*
```

---

## Running the Automated Test Suite

Verify the QuickJS runtime, bindings, TypeScript transpiler, ES modules, timers, signals, and GDScript interop with:

```bash
./godot-js-engine/bin/godot.x11.opt.tools.64 --no-window --audio-driver Dummy --path godot-js-engine/modules/javascript/tests
```

You can also run the exact same suite against the compiled export templates:

```bash
./godot-js-engine/bin/godot.x11.opt.debug.64 --no-window --audio-driver Dummy --path godot-js-engine/modules/javascript/tests
./godot-js-engine/bin/godot.x11.opt.64 --no-window --audio-driver Dummy --path godot-js-engine/modules/javascript/tests
```

Expected output:

```text
=== Suite Finished: 64 passed, 0 failed ===
```

*(Generated test artifacts such as `generated_godot.d.ts` and `.import/` are gitignored inside `godot-js-engine/modules/javascript/tests/`.)*

---

[← Documentation Index](../README.md) | [Next: Quickstart: JavaScript →](quickstart-javascript.md)
