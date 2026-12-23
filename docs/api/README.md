# API Reference Overview

[← Async Signals, Timers, and Memory Management](../guides/async-signals-and-timers.md) | [Next: Variant Types →](variant-types.md)

GodotJS dynamically binds **100% of Godot 3.x's API** directly from `ClassDB`, `Variant`, `Engine`, and `GlobalConstants` at runtime — nothing is hardcoded or omitted.

For exhaustive per-method parameter lists and engine internals, refer to the official [Godot 3.6 Class Reference](https://docs.godotengine.org/en/3.6/classes/index.html) or your project's generated `godot.d.ts`.

---

## API Reference Pages

| Page | Coverage |
|---|---|
| [Variant Types](variant-types.md) | All **27** Variant types (primitives, 2D/3D math, `Color`, `NodePath`, `RID`, collections, and all 7 `Pool*Array` types) |
| [Built-in Functions](builtin-functions.md) | All **~88** GDScript global built-in functions |
| [Engine Singletons](engine-singletons.md) | All **26** Engine singletons (`Input`, `OS`, `Engine`, servers, etc.) |
| [Core and Scene Classes](core-and-scene-classes.md) | Core objects, I/O, threading, scene tree, 2D, 3D, UI, animation, audio, networking, shaders |
| [Global Constants and Enums](global-constants.md) | `PI`/`TAU`/`INF`/`NAN`, error codes, input constants, `TYPE_*`, `PROPERTY_HINT_*`, `RPC_MODE_*`, class enums |
| [JS/TS Runtime Helpers and Decorators](js-runtime-and-decorators.md) | `console`, timers, async helpers, `preload`, `generate_dts`, `"godot"` module, static JS metadata, TS decorators |

---

## Reserved ECMAScript Globals

GodotJS **never shadows** built-in JavaScript globals. Names that collide with ECMAScript are exposed globally with a `Godot` prefix, while keeping their original names inside the `"godot"` module and `globalThis.godot`:

| Godot Name | Global Alias in JS/TS | Via `"godot"` Module / Namespace |
|---|---|---|
| `Object` | `GodotObject` | `import { Object } from "godot"` / `godot.Object` |
| `JSON` | `GodotJSON` | `import { JSON } from "godot"` / `godot.JSON` |
| `typeof()` | *(JS keyword)* | `godot.typeof(value)` |
| Other reserved JS names (`Array`, `String`, `Number`, `Boolean`, `Math`, `Date`, `Error`, `Map`, `Set`, `Promise`, etc.) | `Godot<Name>` (if registered) | `godot.<Name>` |

---

## Leading-Underscore Core Classes

In Godot 3.x's `ClassDB`, several core classes are registered internally with a leading underscore (`_`). GodotJS exposes them cleanly **without** the underscore:

| Internal `ClassDB` Name | Exposed Name in JS/TS |
|---|---|
| `_File` | `File` |
| `_Directory` | `Directory` |
| `_Thread` | `Thread` |
| `_Mutex` | `Mutex` |
| `_Semaphore` | `Semaphore` |
| `_OS` | `OS` (singleton) |
| `_Engine` | `Engine` (singleton) |
| `_JSON` | `GodotJSON` (singleton) / `godot.JSON` |
| `_ResourceLoader` | `ResourceLoader` (singleton) |
| `_ResourceSaver` | `ResourceSaver` (singleton) |
| `_Geometry` | `Geometry` (singleton) |
| `_Marshalls` | `Marshalls` (singleton) |
| `_ClassDB` | `ClassDB` (singleton) |

---

[← Async Signals, Timers, and Memory Management](../guides/async-signals-and-timers.md) | [Next: Variant Types →](variant-types.md)
