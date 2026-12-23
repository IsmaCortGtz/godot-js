# Async Signals, Timers, and Memory Management

[← Modules, Autoloads, and Interoperability](modules-and-interoperability.md) | [Next: API Reference Overview →](../api/README.md)

Official Godot references:
- [Signals](https://docs.godotengine.org/en/3.6/getting_started/step_by_step/signals.html)
- [Object](https://docs.godotengine.org/en/3.6/classes/class_object.html)
- [SceneTreeTimer](https://docs.godotengine.org/en/3.6/classes/class_scenetreetimer.html)
- [Reference](https://docs.godotengine.org/en/3.6/classes/class_reference.html)

---

## Connecting and Emitting Signals

```javascript
export default class Enemy extends Area2D {
    static signals = {
        damaged: ["amount", "remaining"],
        died: [],
    };

    hp = 50;

    _ready() {
        // Standard connection
        this.connect("body_entered", this, "_on_body_entered");

        // One-shot & deferred connection
        this.connect("died", this, "_cleanup", [], GodotObject.CONNECT_ONESHOT | GodotObject.CONNECT_DEFERRED);
    }

    take_damage(amount) {
        this.hp = Math.max(0, this.hp - amount);
        this.emit_signal("damaged", amount, this.hp);
        if (this.hp === 0) {
            this.emit_signal("died");
        }
    }
}
```

---

## Awaiting Signals with `async` / `await`

Replace GDScript's `yield(obj, "signal")` with `await to_signal(obj, "signal")` or `await obj.once("signal")`.

Resolution rules:
- **0 signal arguments:** resolves to `undefined`
- **1 signal argument:** resolves directly to that value
- **2+ signal arguments:** resolves to a JS array (use destructuring)

```javascript
export default class Intro extends Node {
    async _ready() {
        // 0 arguments
        await to_signal(this.get_tree().create_timer(1.0), "timeout");
        console.log("Timer fired");

        // Shorthand method on any GodotObject
        await this.once("custom_ready");

        // Multiple arguments -> array destructuring
        const [amount, remaining] = await to_signal(enemy, "damaged");
        console.log(`Took ${amount}, remaining ${remaining}`);
    }
}
```

> `yield` is also provided as a global alias for `to_signal` to ease porting from GDScript (note: `yield` is a reserved keyword in strict mode/ES modules, so always prefer `to_signal()` or `.once()`).

---

## Timers and Microtasks

GodotJS provides standard browser-style timers integrated with the Godot frame loop:

```javascript
// One-shot timeout
const id = setTimeout(() => {
    console.log("Fired after 500ms");
}, 500);
// Cancel before firing:
// clearTimeout(id);

// Repeating interval
let ticks = 0;
const intervalId = setInterval(() => {
    ticks += 1;
    console.log("Tick", ticks);
    if (ticks >= 3) {
        clearInterval(intervalId);
    }
}, 250);

// Microtask (runs immediately after the current JS stack unwinds)
queueMicrotask(() => {
    console.log("Microtask executed");
});
```

For pause-aware game timers, prefer [`SceneTree.create_timer()`](https://docs.godotengine.org/en/3.6/classes/class_scenetreetimer.html) or a [`Timer`](https://docs.godotengine.org/en/3.6/classes/class_timer.html) node.

---

## Object Lifetime and Memory Management

Godot 3.x has two lifetime models:

1. **`Reference` subclasses** (`File`, `Directory`, `Resource`, `PackedScene`, `ConfigFile`, etc.):
   - Automatically reference-counted in sync with the QuickJS garbage collector. You do **not** need to call `free()`.
2. **Non-`Reference` `GodotObject` / `Node` subclasses** (`Node`, `Node2D`, `Spatial`, `Control`, etc.):
   - Owned by the scene tree (or you, if unparented).
   - Call `node.queue_free()` to safely remove and destroy at the end of the frame.
   - Call `obj.free()` to destroy a detached object immediately.

```javascript
// Safe check before touching a possibly freed node
if (is_instance_valid(targetNode)) {
    targetNode.position = new Vector2(0, 0);
}
```

If JS holds a stale wrapper to a freed Godot object and attempts to read/write a property, QuickJS throws a clean `ReferenceError: Godot object has been freed` instead of crashing the engine.

---

[← Modules, Autoloads, and Interoperability](modules-and-interoperability.md) | [Next: API Reference Overview →](../api/README.md)
