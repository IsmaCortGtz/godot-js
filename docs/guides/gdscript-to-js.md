# GDScript to JavaScript / TypeScript

[← Quickstart: TypeScript](../getting-started/quickstart-typescript.md) | [Next: Editor, Autocomplete, and Tooling →](editor-and-tooling.md)

Use this reference to translate GDScript patterns directly into idiomatic JavaScript or TypeScript in GodotJS.

Official Godot reference: [GDScript Basics (Godot 3.6)](https://docs.godotengine.org/en/3.6/tutorials/scripting/gdscript/gdscript_basics.html).

---

## Side-by-Side Translation Table

| Feature | GDScript | JavaScript | TypeScript |
|---|---|---|---|
| Inheritance | `extends Node2D` | `export default class MyNode extends Node2D {}` | `export default class MyNode extends Node2D {}` |
| Tool script | `tool` | `static tool = true;` | `@tool` |
| Class name | `class_name Player` | `static class_name = "Player";` | `@class_name("Player")` |
| Script icon | `icon("res://icon.png")` | `static icon = "res://icon.png";` | `@icon("res://icon.png")` |
| Exported variable | `export var speed = 200` | `static exports = { speed: 200 };` | `@export speed: number = 200;` |
| Export with hint | `export(int, 0, 100) var hp = 100` | `static exports = { hp: { type: TYPE_INT, default: 100, hint: PROPERTY_HINT_RANGE, hint_string: "0,100,1" } };` | `@export({ type: TYPE_INT, hint: PROPERTY_HINT_RANGE, hint_string: "0,100,1" }) hp: number = 100;` |
| Custom signal | `signal hit(dmg)` | `static signals = { hit: ["dmg"] };` | `@signal("dmg") hit;` |
| Node reference | `onready var s = $Sprite` | `static onready = { s: "Sprite" };` | `@onready("Sprite") s!: Sprite;` |
| Inline `$Child` | `$Child/Label` | `this.$("Child/Label")` | `this.$<Label>("Child/Label")` |
| Instantiation | `Node2D.new()` | `new Node2D()` or `Node2D.new()` | `new Node2D()` or `Node2D.new()` |
| Yield / await signal | `yield(obj, "sig")` | `await to_signal(obj, "sig")` or `await obj.once("sig")` | `await to_signal(obj, "sig")` or `await obj.once("sig")` |
| Math operators | `a + b`, `a * s`, `-a` | `a.add(b)`, `a.mul(s)`, `a.neg()` | `a.add(b)`, `a.mul(s)`, `a.neg()` |
| Type check | `typeof(x)` | `godot.typeof(x)` | `godot.typeof(x)` |
| Base `Object` class | `Object` | `GodotObject` or `import { Object } from "godot"` | `GodotObject` or `import { Object } from "godot"` |
| `JSON` singleton | `JSON.parse(s)` | `GodotJSON.parse(s)` or native `JSON.parse(s)` | `GodotJSON.parse(s)` or native `JSON.parse(s)` |
| Print | `print("hi", x)` | `print("hi", x)` or `console.log("hi", x)` | `print("hi", x)` or `console.log("hi", x)` |
| Preload resource | `preload("res://a.tscn")` | `preload("res://a.tscn")` | `preload("res://a.tscn")` |
| Load resource | `load("res://a.tscn")` | `load("res://a.tscn")` | `load("res://a.tscn")` |
| Packed arrays | `PoolVector2Array([...])` | `PoolVector2Array([...])` | `PoolVector2Array([...])` |
| Byte array | `PoolByteArray([1, 2])` | `PoolByteArray([1, 2])` / `new Uint8Array([1, 2])` | `PoolByteArray([1, 2])` / `new Uint8Array([1, 2])` |
| `for i in range(5):` | `for i in range(5):` | `for (const i of range(5)) {}` or `for (let i = 0; i < 5; i++) {}` | same as JS |
| `match x:` | `match x:` | `switch (x) { case ...: break; }` | same as JS |
| RPC method | `puppet func sync():` | `static rpc = { sync: RPC_MODE_PUPPET };` | `@rpc(RPC_MODE_PUPPET) sync() {}` |
| RPC property | `puppet var hp = 100` | `static rset = { hp: RPC_MODE_PUPPET };` | `@rset(RPC_MODE_PUPPET) hp = 100;` |

---

## Reserved ECMAScript Globals

GodotJS **never overwrites** standard JavaScript globals (`Object`, `JSON`, `Array`, `String`, `Number`, `Boolean`, `Math`, `Date`, `Error`, `Map`, `Set`, `Promise`, `typeof`, etc.).

- Use **`GodotObject`** globally, or `import { Object as GodotObject } from "godot"`.
- Use **`GodotJSON`** globally, or `import { JSON as GodotJSON } from "godot"`.
- Use **`godot.typeof(value)`** instead of `typeof(value)` (since `typeof` is a JS keyword).

---

## Practical Migration Example

**GDScript:**
```gdscript
extends Area2D

signal collected(points)
export var points = 10

func _ready():
    connect("body_entered", self, "_on_body_entered")

func _on_body_entered(body):
    if body.is_in_group("player"):
        emit_signal("collected", points)
        queue_free()
```

**JavaScript:**
```javascript
export default class Coin extends Area2D {
    static signals = {
        collected: ["points"],
    };

    static exports = {
        points: 10,
    };

    _ready() {
        this.connect("body_entered", this, "_on_body_entered");
    }

    _on_body_entered(body) {
        if (body && body.is_in_group("player")) {
            this.emit_signal("collected", this.points);
            this.queue_free();
        }
    }
}
```

---

[← Quickstart: TypeScript](../getting-started/quickstart-typescript.md) | [Next: Editor, Autocomplete, and Tooling →](editor-and-tooling.md)
