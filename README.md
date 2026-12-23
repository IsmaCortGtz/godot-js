<p align="center">
  <img src="docs/public/logo.svg" width="140" alt="GodotJS Logo" />
</p>

<h1 align="center">GodotJS</h1>

<p align="center">
  <strong>JavaScript and TypeScript scripting for Godot 3.x, powered by <a href="https://github.com/quickjs-ng/quickjs">QuickJS-ng</a>.</strong><br/>
  Zero npm. Zero bundlers. 100% GDScript replacement in both the editor and exported builds.
</p>

<p align="center">
  <a href="https://github.com/IsmaCortGtz/godot-js-engine"><img src="https://img.shields.io/badge/Godot-3.0%20–%203.x-478CBF?logo=godotengine&logoColor=white" alt="Godot 3.0 to 3.x" /></a>
  <a href="https://github.com/quickjs-ng/quickjs"><img src="https://img.shields.io/badge/QuickJS--ng-v0.18.0-F7DF1E?logo=javascript&logoColor=1E293B" alt="QuickJS-ng v0.18.0" /></a>
  <a href="docs/getting-started/quickstart-typescript.md"><img src="https://img.shields.io/badge/TypeScript-Native%20C%2B%2B%20Transpiler-3178C6?logo=typescript&logoColor=white" alt="Native TypeScript" /></a>
  <a href="docs/index.md"><img src="https://img.shields.io/badge/Docs-VitePress-646CFF?logo=vitepress&logoColor=white" alt="VitePress Docs" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg" alt="MIT License" /></a>
</p>

---

## Why GodotJS?

- **100% Godot 3.x API Coverage** — Dynamically binds every `ClassDB` class (methods, properties, constants, enums), all **27 `Variant` types**, all **26 Engine singletons**, all `GlobalConstants`, and all **~88 GDScript global built-in functions**.
- **Zero npm, Zero Build Step** — Write modern ES2020+ **JavaScript** (`.js`, `.mjs`, `.jsc`) and **TypeScript** (`.ts`, `.mts`) directly inside Godot with no `package.json`, `node_modules`, or external bundler.
- **Built-in C++ TypeScript Transpiler** — Preserves 1:1 line numbers for stack traces, supports Godot decorators (`@tool`, `@class_name`, `@icon`, `@export`, `@onready`, `@signal`, `@rpc`, `@rset`), and automatically pre-transpiles `.ts`/`.mts` on export.
- **Native ES Modules & Async Signals** — `import` / `export` from `"godot"`, `res://`, or relative paths. Await signals with `to_signal()` / `obj.once()`, plus `setTimeout`, `setInterval`, `queueMicrotask`, and `console.*`.
- **Full Editor Integration** — Dedicated `JSScript`/`TSScript` icons, syntax highlighting, context-aware VSCode-style autocomplete, live call hints, Ctrl+Click lookup, and one-click `godot.d.ts`, `tsconfig.json`, and `jsconfig.json` generation.
- **Export-Ready & Portable** — Pure bytecode interpreter (no JIT required), ideal for desktop and future homebrew/console ports.

## Downloads & Releases

Prebuilt editors and export templates (`.tpz`) for all supported Godot `3.*` branches are published on **[GitHub Releases](https://github.com/IsmaCortGtz/godot-js/releases)**.

### Release Tag Format

GitHub Releases do not allow duplicate tags, so each build uses **`<major>.<minor>.<patch>-<build>`** (no `v` prefix):

- First build of Godot `3.6.3`: `3.6.3-1`
- Second build of Godot `3.6.3`: `3.6.3-2`
- First build of Godot `3.7.0` (`3.x`): `3.7.0-1`

### Supported Engine Branches (`IsmaCortGtz/godot-js-engine`)

Every `3.6`–`3.0` branch is based on Godot's **latest official `*-stable` tag** plus the unified QuickJS-ng module (`modules/javascript/` + `thirdparty/quickjs/`), verified with **`64 passed, 0 failed`**:

| Branch | Base Godot Version | `VERSION_FULL_CONFIG` | Status |
|---|---|---|---|
| `3.x` | `3.7.dev` (upstream `3.x`) | `3.7.dev` | Active development (`64/64` tests) |
| `3.6` | `3.6.3-stable` | `3.6.3.stable` | Verified (`64/64` tests) |
| `3.5` | `3.5.3-stable` | `3.5.3.stable` | Verified (`64/64` tests) |
| `3.4` | `3.4.5-stable` | `3.4.5.stable` | Verified (`64/64` tests) |
| `3.3` | `3.3.4-stable` | `3.3.4.stable` | Verified (`64/64` tests) |
| `3.2` | `3.2.3-stable` | `3.2.3.stable` | Verified (`64/64` tests) |
| `3.1` | `3.1.2-stable` | `3.1.2.stable` | Verified (`64/64` tests) |
| `3.0` | `3.0.6-stable` | `3.0.6.stable` | Verified (`64/64` tests) |

### Installing Export Templates (`.tpz`)

1. Download the matching `GodotJS_v<version>_export_templates.tpz` from [GitHub Releases](https://github.com/IsmaCortGtz/godot-js/releases).
2. Open the matching **GodotJS Editor**.
3. Go to **Editor → Manage Export Templates… → Install from File** and select the downloaded `.tpz`.

> **Note on Editor Mirrors:** Stock Godot 3.x hardcodes its built-in template mirror list to `https://godotengine.org/mirrorlist/<version>.json`, so custom GitHub Release URLs cannot be added directly to the editor's mirror dropdown. Use **Install from File** instead.

### Building via GitHub Actions

Two manual (`workflow_dispatch`) workflows live in `.github/workflows/`:

- **[Build Editor](.github/workflows/build-editor.yml)** — Builds Linux x86_64, Windows x86_64, and macOS editors from any selectable `engine_branch` (`3.x`, `3.6`–`3.0`), runs the JS/TS test suite on Linux, generates `SHA512-SUMS.txt`, and publishes a GitHub Release.
- **[Build Export Templates](.github/workflows/build-templates.yml)** — Builds debug + release export templates (Linux, Windows, macOS, Web/HTML5, and optional Android), packages them into Godot's `.tpz` format with `templates/version.txt`, and publishes a GitHub Release.

## Repository Structure

```text
godot-js/
├── godot-js-engine/  # Git submodule: Godot 3.x engine + QuickJS module (branch: 3.x)
├── basic-demo/       # "Star Collector" playable 2D demo (100% JS + TS, zero GDScript)
├── docs/             # Human documentation site (VitePress, English)
├── agent_docs/       # Technical architecture & maintenance docs for AI agents
├── AGENTS.md         # Onboarding guide & rules for AI coding agents
├── LICENSE           # MIT License (same as Godot Engine)
└── README.md
```

Additional example projects can be added directly at the repository root alongside `basic-demo/`.

## Quick Start

### 1. Clone with Submodules

```bash
git clone --recurse-submodules git@github.com:IsmaCortGtz/godot-js.git
cd godot-js
```

### 2. Build the Editor and Linux Export Templates

```bash
cd godot-js-engine

# Editor (outputs bin/godot.x11.opt.tools.64)
scons platform=x11 target=release_debug tools=yes debug_symbols=no linker=gold -j4

# Debug export template (outputs bin/godot.x11.opt.debug.64)
scons platform=x11 target=release_debug tools=no debug_symbols=no linker=gold -j4

# Release export template (outputs bin/godot.x11.opt.64)
scons platform=x11 target=release tools=no debug_symbols=no linker=gold -j4
```

Install the export templates for the editor:

```bash
mkdir -p ~/.local/share/godot/templates/3.7.dev
cp bin/godot.x11.opt.debug.64 ~/.local/share/godot/templates/3.7.dev/linux_x11_64_debug
cp bin/godot.x11.opt.64 ~/.local/share/godot/templates/3.7.dev/linux_x11_64_release
chmod +x ~/.local/share/godot/templates/3.7.dev/linux_x11_64_*
```

### 3. Open and Run `basic-demo/`

```bash
# Open in the GodotJS Editor
./godot-js-engine/bin/godot.x11.opt.tools.64 -e --path basic-demo

# Play directly
./godot-js-engine/bin/godot.x11.opt.tools.64 --path basic-demo
```

### 4. Preview the VitePress Documentation Locally

```bash
npm --prefix docs install
npm --prefix docs run docs:dev
```

## Documentation

### For Developers (VitePress Site in `docs/`)
- **Getting Started:** [Installation & Building](docs/getting-started/installation-and-building.md) · [Quickstart: JavaScript](docs/getting-started/quickstart-javascript.md) · [Quickstart: TypeScript](docs/getting-started/quickstart-typescript.md)
- **Core Guides:** [GDScript to JS/TS](docs/guides/gdscript-to-js.md) · [Editor & Tooling](docs/guides/editor-and-tooling.md) · [Modules & Interop](docs/guides/modules-and-interoperability.md) · [Async Signals & Timers](docs/guides/async-signals-and-timers.md)
- **API Reference:** [Overview](docs/api/README.md) · [Variant Types (27)](docs/api/variant-types.md) · [Built-in Functions (~88)](docs/api/builtin-functions.md) · [Engine Singletons (26)](docs/api/engine-singletons.md) · [Core & Scene Classes](docs/api/core-and-scene-classes.md) · [Global Constants](docs/api/global-constants.md) · [Runtime Helpers & Decorators](docs/api/js-runtime-and-decorators.md)

### For AI Agents & Engine Contributors
- [AGENTS.md](AGENTS.md) — Concise agent onboarding and repository rules
- [Engine Architecture](agent_docs/engine-architecture.md) · [Platforms & Homebrew Porting](agent_docs/platforms-and-homebrew.md) · [Integrating Scripting Languages](agent_docs/integrating-scripting-languages.md) · [JS/TS Module Maintenance](agent_docs/js-ts-module-maintenance.md) · [Backporting 3.x → 3.0–3.6](agent_docs/backporting-3x-branches.md)

## Useful Links

- **Engine Submodule Repo:** [IsmaCortGtz/godot-js-engine](https://github.com/IsmaCortGtz/godot-js-engine) (branch `3.x`)
- **Official Godot 3.6 Documentation:** [docs.godotengine.org/en/3.6](https://docs.godotengine.org/en/3.6/)
- **QuickJS-ng Runtime:** [github.com/quickjs-ng/quickjs](https://github.com/quickjs-ng/quickjs)
- **Playable Demo:** [`basic-demo/`](basic-demo/README.md)
- **Issues & Feedback:** [GitHub Issues](https://github.com/IsmaCortGtz/godot-js/issues)

## License

GodotJS is released under the **MIT License**, the same license as Godot Engine. See [`LICENSE`](LICENSE) for details.
