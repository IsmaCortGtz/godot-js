# Global Constants and Enums

[← Core and Scene Classes](core-and-scene-classes.md) | [Next: JS/TS Runtime Helpers and Decorators →](js-runtime-and-decorators.md)

All Godot 3.x `GlobalConstants`, math constants, and RPC constants are exposed globally and under `godot.*`.

Official reference: [Godot 3.6 `@GlobalScope`](https://docs.godotengine.org/en/3.6/classes/class_@globalscope.html).

---

## Math Constants

`PI`, `TAU`, `INF`, `NAN`

```javascript
const fullTurn = TAU;               // 2 * PI
const halfTurn = PI;
console.log(is_inf(INF), is_nan(NAN), fullTurn / halfTurn);
```

## Error Codes

`OK`, `FAILED`, `ERR_UNAVAILABLE`, `ERR_UNCONFIGURED`, `ERR_UNAUTHORIZED`, `ERR_PARAMETER_RANGE_ERROR`, `ERR_OUT_OF_MEMORY`, `ERR_FILE_NOT_FOUND`, `ERR_FILE_CANT_OPEN`, `ERR_INVALID_DATA`, `ERR_INVALID_PARAMETER`, `ERR_TIMEOUT`, etc.

```javascript
const f = new File();
const err = f.open("res://does_not_exist.txt", File.READ);
if (err === ERR_FILE_NOT_FOUND) {
    console.log("File not found!");
}
```

## Input Constants

- Keyboard: `KEY_SPACE`, `KEY_ESCAPE`, `KEY_ENTER`, `KEY_LEFT`, `KEY_RIGHT`, `KEY_UP`, `KEY_DOWN`, `KEY_A`..`KEY_Z`, `KEY_0`..`KEY_9`, `KEY_F1`..`KEY_F12`, etc.
- Mouse: `BUTTON_LEFT`, `BUTTON_RIGHT`, `BUTTON_MIDDLE`, `BUTTON_WHEEL_UP`, `BUTTON_WHEEL_DOWN`.
- Gamepad: `JOY_BUTTON_0`..`JOY_BUTTON_15`, `JOY_AXIS_0`..`JOY_AXIS_9`.

```javascript
if (Input.is_key_pressed(KEY_ESCAPE)) {
    this.get_tree().quit();
}
```

## Variant & Property Export Constants

- `TYPE_NIL`, `TYPE_BOOL`, `TYPE_INT`, `TYPE_REAL`, `TYPE_STRING`, `TYPE_VECTOR2`, `TYPE_VECTOR3`, `TYPE_COLOR`, `TYPE_OBJECT`, `TYPE_DICTIONARY`, `TYPE_ARRAY`, etc.
- `PROPERTY_HINT_NONE`, `PROPERTY_HINT_RANGE`, `PROPERTY_HINT_ENUM`, `PROPERTY_HINT_FILE`, `PROPERTY_HINT_COLOR_NO_ALPHA`, etc.

```javascript
static exports = {
    difficulty: {
        type: TYPE_INT,
        default: 1,
        hint: PROPERTY_HINT_ENUM,
        hint_string: "Easy,Normal,Hard",
    },
};
```

## RPC Mode Constants

`RPC_MODE_DISABLED`, `RPC_MODE_REMOTE`, `RPC_MODE_MASTER`, `RPC_MODE_PUPPET`, `RPC_MODE_SLAVE`, `RPC_MODE_REMOTESYNC`, `RPC_MODE_SYNC`, `RPC_MODE_MASTERSYNC`, `RPC_MODE_PUPPETSYNC`

```javascript
static rpc = {
    server_ping: RPC_MODE_MASTER,
    client_pong: RPC_MODE_PUPPET,
    broadcast_chat: RPC_MODE_REMOTESYNC,
};
```

## Class Constants & Nested Enums

Every `ClassDB` class exposes its integer constants and nested enum objects directly on the class constructor:

```javascript
console.log(File.READ, File.WRITE);
console.log(Node.PAUSE_MODE_PROCESS);
console.log(GodotObject.CONNECT_ONESHOT, GodotObject.CONNECT_DEFERRED);
console.log(Control.PRESET_FULL_RECT);
console.log(Tween.TRANS_SINE, Tween.EASE_OUT);
```

---

[← Core and Scene Classes](core-and-scene-classes.md) | [Next: JS/TS Runtime Helpers and Decorators →](js-runtime-and-decorators.md)
