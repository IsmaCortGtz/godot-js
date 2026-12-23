# Quickstart: JavaScript

[← Installation and Building](installation-and-building.md) | [Next: Quickstart: TypeScript →](quickstart-typescript.md)

GodotJS runs modern ES2020+ **JavaScript** (`.js`, `.mjs`, `.jsc`) directly inside Godot 3.x via QuickJS-ng — **no `package.json`, no `node_modules`, no bundler, and no build step**.

Official Godot references:
- [Nodes and Scenes](https://docs.godotengine.org/en/3.6/getting_started/step_by_step/nodes_and_scenes.html)
- [Scripting Languages](https://docs.godotengine.org/en/3.6/getting_started/step_by_step/scripting_languages.html)
- [Signals](https://docs.godotengine.org/en/3.6/getting_started/step_by_step/signals.html)
- [Using InputEvent](https://docs.godotengine.org/en/3.6/tutorials/inputs/inputevent.html)

---

## Attaching a JavaScript Script in the Editor

1. Select any node in the Scene tree and click **Attach Script**.
2. Set **Language** to **JavaScript** (`.js` extension).
3. Save the script inside `res://scripts/`.

---

## Complete Script Anatomy

Every attachable script exports a default class extending a Godot class:

```javascript
import { clampNumber } from "./math_utils.js";

export default class Player extends KinematicBody2D {
    // Optional metadata
    static tool = false;
    static class_name = "Player";
    static icon = "res://icon.png";

    // Properties exposed in the Godot Inspector
    static exports = {
        speed: 320.0,
        display_name: "Hero",
        health: {
            type: TYPE_INT,
            default: 100,
            hint: PROPERTY_HINT_RANGE,
            hint_string: "0,100,1",
        },
    };

    // Custom signals
    static signals = {
        health_changed: ["new_health"],
        died: [],
    };

    // Automatically resolved right before _ready()
    static onready = {
        sprite: "Sprite",
        camera: "Camera2D",
    };

    // Optional high-level multiplayer RPC/RSET modes
    // static rpc = { sync_position: RPC_MODE_PUPPET };
    // static rset = { networked_health: RPC_MODE_PUPPET };

    // Instance fields
    velocity = new Vector2(0, 0);

    _init() {
        // Called when the object is constructed (before entering the scene tree)
    }

    _enter_tree() {
        // Called when the node enters the SceneTree
    }

    _ready() {
        console.log(`${this.display_name} is ready with ${this.health} HP`);
        this.add_to_group("player");
    }

    _physics_process(delta) {
        const dir = new Vector2(0, 0);
        if (Input.is_action_pressed("move_right")) dir.x += 1;
        if (Input.is_action_pressed("move_left")) dir.x -= 1;
        if (Input.is_action_pressed("move_down")) dir.y += 1;
        if (Input.is_action_pressed("move_up")) dir.y -= 1;

        this.velocity = dir.length_squared() > 0
            ? dir.normalized().mul(this.speed)
            : new Vector2(0, 0);

        this.move_and_slide(this.velocity);
        this.position = new Vector2(
            clampNumber(this.position.x, 24, 776),
            clampNumber(this.position.y, 24, 576)
        );
    }

    _input(event) {
        if (event instanceof InputEventKey && event.pressed && event.scancode === KEY_SPACE) {
            this.take_damage(10);
        }
    }

    take_damage(amount) {
        this.health = clamp(this.health - amount, 0, 100);
        this.emit_signal("health_changed", this.health);
        if (this.health === 0) {
            this.emit_signal("died");
        }
    }

    _exit_tree() {
        console.log("Player exited tree");
    }
}
```

---

## Lifecycle Callbacks

All standard Godot node callbacks work identically to GDScript:

| Callback | When It Runs |
|---|---|
| `_init()` | Object construction (before entering the tree) |
| `_enter_tree()` | Entering the `SceneTree` |
| `_ready()` | After the node and all its children enter the tree (`onready` refs are populated) |
| `_process(delta)` | Every rendered frame |
| `_physics_process(delta)` | Every fixed physics tick |
| `_input(event)` | Every input event before UI handling |
| `_unhandled_input(event)` | Input events not consumed by UI |
| `_draw()` | Custom 2D drawing on `CanvasItem` nodes (trigger with `this.update()`) |
| `_notification(what)` | Low-level engine notifications (e.g., `Node.NOTIFICATION_EXIT_TREE`) |
| `_exit_tree()` | Leaving the `SceneTree` |

See [Node](https://docs.godotengine.org/en/3.6/classes/class_node.html) for the full lifecycle order.

---

## Value-Type Operator Helpers

Because JavaScript does not support operator overloading, all Godot math/value types provide fluent operator methods:

```javascript
const a = new Vector2(3, 4);
const b = new Vector2(1, 2);

const sum = a.add(b);       // Vector2(4, 6)
const diff = a.sub(b);      // Vector2(2, 2)
const scaled = a.mul(2);    // Vector2(6, 8)
const divided = a.div(2);   // Vector2(1.5, 2)
const negated = a.neg();    // Vector2(-3, -4)
const equal = a.eq(b);      // false
const copy = a.clone();     // independent Vector2(3, 4)
```

See [Variant Types](../api/variant-types.md) for all 27 types.

---

## ES Modules (`import` / `export`)

Split logic into standard ES modules without any bundler:

```javascript
// res://scripts/math_utils.js
export function clampNumber(value, minVal, maxVal) {
    return Math.max(minVal, Math.min(maxVal, value));
}
```

```javascript
// res://scripts/main.js
import { clampNumber } from "./math_utils.js";
import { Object as GodotObj, JSON as GodotJson, Node2D, Vector2 } from "godot";

export default class Main extends Node2D {
    _ready() {
        console.log(clampNumber(150, 0, 100)); // 100
        console.log(GodotJson.print({ ok: true }));
    }
}
```

---

## Awaiting Signals & Using Timers

```javascript
export default class Cutscene extends Node {
    async _ready() {
        await to_signal(this.get_tree().create_timer(1.0), "timeout");
        console.log("1 second later...");

        // Alternative shorthand:
        await this.get_tree().create_timer(0.5).once("timeout");
        console.log("1.5 seconds later...");

        // Standard JS timer:
        setTimeout(() => console.log("Done!"), 250);
    }
}
```

---

## Next Steps

- Try [Quickstart: TypeScript](quickstart-typescript.md) for native `.ts` scripts with decorators.
- Explore the playable [`basic-demo/`](https://github.com/IsmaCortGtz/godot-js/tree/main/basic-demo) project.
- Browse the [API Reference](../api/README.md).
