# JS/TS Runtime Helpers and Decorators

[← Global Constants and Enums](global-constants.md) | [Back to Documentation Index →](../README.md)

These APIs are provided specifically by **GodotJS** (QuickJS-ng integration) on top of the Godot 3.x API.

---

## `console`

```javascript
console.log("General info", 123, new Vector2(1, 2));
console.info("Info message");
console.debug("Debug message");
console.warn("Warning message");
console.error("Error message");
```

## Timers & Microtasks

```javascript
const tid = setTimeout(() => console.log("Once after 100ms"), 100);
clearTimeout(tid);

const iid = setInterval(() => console.log("Every 500ms"), 500);
clearInterval(iid);

queueMicrotask(() => console.log("Next microtask"));
```

## Async Signal Helpers

- `to_signal(object, signal_name)` → `Promise<any>`
- `yield(object, signal_name)` → alias of `to_signal` (prefer `to_signal` in ES modules)
- `object.once(signal_name)` → `Promise<any>`

```javascript
await to_signal(this.get_tree().create_timer(1.0), "timeout");
await this.once("custom_signal");
```

## `GodotObject` & `Node` Helpers

- `object.free()` — Immediately frees a non-`Reference` Godot object.
- `object.toString()` — Human-readable representation of the wrapped object.
- `node.$(path)` — Concise alias for `node.get_node(path)` (supports generics in TypeScript: `this.$<Label>("HUD/Score")`).

## Resource & Tooling Helpers

- `preload(path)` — Loads a resource from `res://` synchronously.
- `generate_dts(output_path = "res://godot.d.ts")` — Writes full TypeScript definitions for the current engine build.

## Virtual `"godot"` Module & `globalThis.godot`

Contains every Godot class, Variant type, singleton, constant, and built-in function under their **original unaliased names**:

```javascript
import godot, { Object as GodotObj, JSON as GodotJson, Node2D, Vector2 } from "godot";

console.log(godot.typeof(new Vector2(1, 2)) === TYPE_VECTOR2);
```

## JavaScript Static Class Metadata

```javascript
export default class MyNode extends Node2D {
    static tool = false;
    static class_name = "MyNode";
    static icon = "res://icon.png";
    static exports = { speed: 200.0 };
    static signals = { hit: ["damage"] };
    static onready = { sprite: "Sprite" };
    static rpc = { sync_state: RPC_MODE_PUPPET };
    static rset = { hp: RPC_MODE_PUPPET };
}
```

## TypeScript Decorators

```typescript
@tool
@class_name("MyTSNode")
@icon("res://icon.png")
export default class MyTSNode extends Node2D {
    @export
    speed: number = 200.0;

    @export({ type: TYPE_INT, hint: PROPERTY_HINT_RANGE, hint_string: "0,100,1" })
    hp: number = 100;

    @onready("Sprite")
    sprite!: Sprite;

    @signal("damage")
    hit;

    @rset(RPC_MODE_PUPPET)
    synced_hp: number = 100;

    @rpc(RPC_MODE_PUPPET)
    sync_state(pos: Vector2): void {
        this.position = pos;
    }
}
```

---

[← Global Constants and Enums](global-constants.md) | [Back to Documentation Index →](../README.md)
