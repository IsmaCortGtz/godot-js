# GodotJS

**JavaScript and TypeScript scripting for Godot 3.x (`3.7.dev`), powered by [QuickJS-ng](https://github.com/quickjs-ng/quickjs) (v0.18.0).**

Write complete games in **JavaScript** (`.js`, `.mjs`, `.jsc`) and **TypeScript** (`.ts`, `.mts`) with **zero npm dependencies**, **no Node.js**, and **no external bundler** — in both the Godot Editor and exported Linux binaries.

## Key Features

- **100% Godot 3.x API Coverage** — Dynamically exposes every `ClassDB` class (methods, properties, constants, enums), all **27 `Variant` value types**, all **26 Engine singletons**, all `GlobalConstants`, and all ~88 GDScript global built-in functions.
- **Native Zero-npm TypeScript** — Built-in C++ `TSTranspiler` runs `.ts` / `.mts` directly with 1:1 line-number preservation, full decorator support (`@tool`, `@class_name`, `@icon`, `@export`, `@onready`, `@signal`, `@rpc`, `@rset`), and automatic pre-transpilation on export.
- **Modern ES Modules** — Native `import` / `export` supporting `"godot"`, `res://`, and relative paths (`./`, `../`) with automatic extension resolution.
- **Async/Await Signals & Timers** — `to_signal()`, `obj.once()`, `setTimeout`, `setInterval`, `queueMicrotask`, and `console.*`.
- **Editor Integration** — Dedicated `JSScript` / `TSScript` icons, full syntax highlighting, context-aware VSCode-style autocompletion, live call hints, Ctrl+Click lookup, and `Project → Tools` generators for `godot.d.ts`, `tsconfig.json`, and `jsconfig.json`.
- **Linux Export Templates** — Both debug and release `x11` export templates ship the QuickJS runtime with zero editor overhead.

## Repository Layout

```text
GodotJS/
├── godot-js-engine/  # Git submodule: Godot 3.x engine + QuickJS module (branch: 3.x)
├── docs/           # Complete English documentation & JS API reference
├── basic-demo/     # "Star Collector" playable demo (100% JS + TS, zero GDScript)
├── .gitmodules
├── .gitignore
└── README.md
```

Additional example projects can be added directly at the repository root alongside `basic-demo/`.

## Quick Start

### 1. Clone with Submodules

```bash
git clone --recurse-submodules git@github.com:IsmaCortGtz/godot-js.git
cd godot-js
```

> **Note for contributors / forks:** The `godot-js-engine/` submodule points to [`IsmaCortGtz/godot-js-engine`](https://github.com/IsmaCortGtz/godot-js-engine) on branch `3.x`. To use your own fork:
> ```bash
> git submodule set-url godot-js-engine git@github.com:<your-user>/godot-js-engine.git
> git submodule sync
> ```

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

See [Installation and Building](docs/getting-started/installation-and-building.md) for prerequisites and details.

### 3. Open and Run `basic-demo/`

```bash
# Open in the Godot Editor
./godot-js-engine/bin/godot.x11.opt.tools.64 -e --path basic-demo

# Run directly
./godot-js-engine/bin/godot.x11.opt.tools.64 --path basic-demo
```

See [basic-demo/README.md](basic-demo/README.md) for controls, script overview, and export commands.

## Documentation

Browse the full documentation starting at **[docs/README.md](docs/README.md)**:

### Getting Started
- [Installation and Building](docs/getting-started/installation-and-building.md)
- [Quickstart: JavaScript](docs/getting-started/quickstart-javascript.md)
- [Quickstart: TypeScript](docs/getting-started/quickstart-typescript.md)

### Core Guides
- [GDScript to JavaScript / TypeScript](docs/guides/gdscript-to-js.md)
- [Editor, Autocomplete, and Tooling](docs/guides/editor-and-tooling.md)
- [Modules, Autoloads, and Interoperability](docs/guides/modules-and-interoperability.md)
- [Async Signals, Timers, and Memory Management](docs/guides/async-signals-and-timers.md)

### Complete API Reference
- [API Reference Overview](docs/api/README.md)
- [Variant Types (All 27 Types)](docs/api/variant-types.md)
- [Built-in Functions (All Global Functions)](docs/api/builtin-functions.md)
- [Engine Singletons (All 26 Singletons)](docs/api/engine-singletons.md)
- [Core and Scene Classes](docs/api/core-and-scene-classes.md)
- [Global Constants and Enums](docs/api/global-constants.md)
- [JS/TS Runtime Helpers and Decorators](docs/api/js-runtime-and-decorators.md)
