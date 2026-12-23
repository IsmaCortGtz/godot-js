# Modules, Autoloads, and Interoperability

[← Editor, Autocomplete, and Tooling](editor-and-tooling.md) | [Next: Async Signals, Timers, and Memory Management →](async-signals-and-timers.md)

Official Godot references:
- [Singletons (AutoLoad)](https://docs.godotengine.org/en/3.6/tutorials/scripting/singletons_autoload.html)
- [Cross-language Scripting](https://docs.godotengine.org/en/3.6/tutorials/scripting/cross_language_scripting.html)
- [Running Code in the Editor (`tool`)](https://docs.godotengine.org/en/3.6/tutorials/plugins/running_code_in_the_editor.html)
- [High-Level Multiplayer](https://docs.godotengine.org/en/3.6/tutorials/networking/high_level_multiplayer.html)

---

## ES Module Resolution Rules

GodotJS implements a native QuickJS ES module loader supporting:

1. **The virtual `"godot"` module** (original unaliased names):
   ```javascript
   import { Object as GodotObj, JSON as GodotJson, Node2D, Vector2, Input } from "godot";
   ```
2. **Relative paths** (`./` and `../`):
   ```javascript
   import { clampNumber } from "./math_utils.js";
   import Star from "./star.ts";
   ```
3. **Project `res://` paths:**
   ```javascript
   import Enemy from "res://scripts/enemy.ts";
   ```
4. **Automatic extension lookup:** If you omit the extension, the loader checks `.ts`, `.js`, `.mts`, `.mjs`, `.jsc` in order.

### Instantiating ES-Module Subclasses Directly

When you import a JS/TS class extending a Godot class and call `new`, GodotJS automatically registers it as a `JSScript` so its signals, exports, and lifecycle hooks work identically to scene-attached scripts:

```javascript
import Star from "./star.ts";

export default class Spawner extends Node2D {
    spawn_star(pos) {
        const star = new Star();
        star.position = pos;
        star.connect("collected", this, "_on_star_collected");
        this.add_child(star);
    }

    _on_star_collected(points) {
        console.log("Collected star worth:", points);
    }
}
```

---

## Autoloads (Singletons)

Add any `.js` or `.ts` file whose default export extends `Node` in **Project → Project Settings → AutoLoad** (for example, `GameState → *res://scripts/game_state.ts`).

Access it from any script:

```javascript
const gameState = this.get_node("/root/GameState");
gameState.add_score(10);
gameState.connect("score_updated", this, "_on_score_updated");
```

---

## Bidirectional Interoperability with GDScript

JavaScript, TypeScript, and GDScript share Godot's `Object` / `Variant` / `ClassDB` model seamlessly.

**Calling GDScript from JS:**
```javascript
const GDHelper = preload("res://scripts/gd_helper.gd");
const helper = GDHelper.new();
console.log(helper.greet("QuickJS"));
helper.connect("done", this, "_on_gd_done");
```

**Calling JS/TS from GDScript:**
```gdscript
var JSClass = preload("res://scripts/enemy.js")
var enemy = JSClass.new()
enemy.take_damage(25)
```

---

## Tool Scripts (`tool` Mode)

Scripts only execute inside the Godot Editor when marked as tool scripts — otherwise `_process` / `_physics_process` stay inactive until the game runs:

**JavaScript:**
```javascript
export default class EditorSpinner extends Sprite {
    static tool = true;

    _process(delta) {
        if (Engine.editor_hint) {
            this.rotation += delta;
        }
    }
}
```

**TypeScript:**
```typescript
@tool
export default class EditorSpinner extends Sprite {
    _process(delta: number): void {
        if (Engine.editor_hint) {
            this.rotation += delta;
        }
    }
}
```

---

## High-Level Multiplayer & RPCs

Declare RPC/RSET modes with `static rpc` / `static rset` (JS) or `@rpc` / `@rset` (TS):

```javascript
export default class NetworkPlayer extends Node2D {
    static rpc = {
        sync_position: RPC_MODE_PUPPET,
        request_fire: RPC_MODE_MASTER,
    };

    static rset = {
        health: RPC_MODE_PUPPET,
    };

    health = 100;

    sync_position(pos) {
        this.position = pos;
    }

    broadcast() {
        this.rpc("sync_position", this.position);
        this.rset("health", this.health);
    }
}
```

---

[← Editor, Autocomplete, and Tooling](editor-and-tooling.md) | [Next: Async Signals, Timers, and Memory Management →](async-signals-and-timers.md)
