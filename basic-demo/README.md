# Star Collector (`basic-demo`)

A playable 2D demo game built **100% in JavaScript and TypeScript** for **GodotJS** — zero GDScript and zero npm dependencies.

## What It Demonstrates

| File | Language | Features Demonstrated |
|---|---|---|
| [`scripts/game_state.ts`](scripts/game_state.ts) | TypeScript | Autoload singleton, `enum`, `interface`, `@signal`, `File` save/load in `user://`, `JSON.stringify` / `JSON.parse` |
| [`scripts/math_utils.js`](scripts/math_utils.js) | JavaScript | Pure ES module exporting reusable helper functions |
| [`scripts/player.js`](scripts/player.js) | JavaScript | `KinematicBody2D`, `static exports`, `static signals`, `Input.is_action_pressed()`, `PoolVector2Array`, custom `_draw()` |
| [`scripts/star.ts`](scripts/star.ts) | TypeScript | `Area2D`, `@export`, `@signal`, dynamic `CollisionShape2D`, signal connection, `_draw()` |
| [`scripts/spawner.js`](scripts/spawner.js) | JavaScript | Importing a TypeScript class (`star.ts`) and JS module (`math_utils.js`), instantiating `new Star()` |
| [`scripts/hud.ts`](scripts/hud.ts) | TypeScript | `CanvasLayer`, `@onready`, connecting to autoload signals |
| [`scenes/Main.tscn`](scenes/Main.tscn) | Scene | Scene composition attaching `.js` and `.ts` scripts |

## Controls

- **Move:** `WASD` or Arrow Keys

## Running the Demo

From the `GodotJS/` repository root:

```bash
# Open in the GodotJS Editor
./godot-js-engine/bin/godot.x11.opt.tools.64 -e --path basic-demo

# Play directly
./godot-js-engine/bin/godot.x11.opt.tools.64 --path basic-demo
```

## Exporting Standalone Linux Binaries

Make sure the Linux export templates are installed (see [Installation and Building](../docs/getting-started/installation-and-building.md)):

```bash
mkdir -p basic-demo/build

# Debug build
./godot-js-engine/bin/godot.x11.opt.tools.64 --no-window --path basic-demo --export-debug "Linux/X11" basic-demo/build/star_collector_debug.x86_64

# Release build
./godot-js-engine/bin/godot.x11.opt.tools.64 --no-window --path basic-demo --export "Linux/X11" basic-demo/build/star_collector.x86_64

# Run the exported game
./basic-demo/build/star_collector.x86_64
```

## IDE Autocomplete

This demo includes pre-generated `godot.d.ts`, `tsconfig.json`, and `jsconfig.json` files for full IntelliSense in VSCode and other LSP editors. You can regenerate them anytime from the Godot Editor via **Project → Tools**.
