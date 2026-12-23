# GodotJS Documentation

Welcome to the **GodotJS** documentation — JavaScript (`.js`, `.mjs`, `.jsc`) and TypeScript (`.ts`, `.mts`) scripting for **Godot 3.x (`3.7.dev`)**, powered by [QuickJS-ng](https://github.com/quickjs-ng/quickjs) (v0.18.0) with **zero npm dependencies**.

For underlying engine concepts, node behavior, physics, rendering, and class details, these guides link directly to the official [Godot 3.6 Documentation](https://docs.godotengine.org/en/3.6/).

---

## Getting Started

1. [Installation and Building](getting-started/installation-and-building.md) — Submodule setup, building the editor and Linux export templates, and running the automated test suite.
2. [Quickstart: JavaScript](getting-started/quickstart-javascript.md) — Your first zero-npm `.js` script, lifecycle hooks, exports, signals, `@onready`, ES modules, and math helpers.
3. [Quickstart: TypeScript](getting-started/quickstart-typescript.md) — Native C++ `TSTranspiler`, supported TS syntax, all Godot decorators, and `godot.d.ts` setup.

## Core Guides

1. [GDScript to JavaScript / TypeScript](guides/gdscript-to-js.md) — Side-by-side translation table and practical examples for migrating GDScript projects.
2. [Editor, Autocomplete, and Tooling](guides/editor-and-tooling.md) — Syntax highlighting, context-aware code completion, `godot.d.ts` / `tsconfig.json` / `jsconfig.json`, VSCode IntelliSense, and exporting games.
3. [Modules, Autoloads, and Interoperability](guides/modules-and-interoperability.md) — ES module resolution, importing `.ts` from `.js`, autoload singletons, GDScript interop, tool scripts, and multiplayer RPCs.
4. [Async Signals, Timers, and Memory Management](guides/async-signals-and-timers.md) — `to_signal()`, `obj.once()`, `setTimeout` / `setInterval`, `queueMicrotask`, and object lifetime safety.

## Complete API Reference

1. [API Reference Overview](api/README.md) — How 100% of Godot's API is exposed, reserved ECMAScript global aliases, and leading-underscore class mappings.
2. [Variant Types](api/variant-types.md) — All **27** Godot 3.x Variant types (primitives, 2D/3D math, `Color`, `NodePath`, `RID`, `Dictionary`, `Array`, and all 7 `Pool*Array` types) with JS examples.
3. [Built-in Functions](api/builtin-functions.md) — All **~88** GDScript global built-in functions with JS examples.
4. [Engine Singletons](api/engine-singletons.md) — All **26** Engine singletons (`Input`, `OS`, `Engine`, `ResourceLoader`, `GodotJSON`, servers, and platform bridges) with JS examples.
5. [Core and Scene Classes](api/core-and-scene-classes.md) — JS examples for every major `ClassDB` subsystem (core objects, I/O, threading, scene tree, 2D, 3D, UI, animation, audio, networking, shaders).
6. [Global Constants and Enums](api/global-constants.md) — `PI`/`TAU`/`INF`/`NAN`, error codes, input constants, `TYPE_*`, `PROPERTY_HINT_*`, `RPC_MODE_*`, and class enums.
7. [JS/TS Runtime Helpers and Decorators](api/js-runtime-and-decorators.md) — `console`, timers, async signal helpers, `preload()`, `generate_dts()`, `"godot"` namespace, static JS metadata, and TS decorators.

---

## Example Projects

- [`basic-demo/`](https://github.com/IsmaCortGtz/godot-js/tree/main/basic-demo) — **Star Collector**, a complete playable 2D game written 100% in JavaScript and TypeScript.
