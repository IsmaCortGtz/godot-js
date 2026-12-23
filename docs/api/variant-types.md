# Variant Types (All 27 Types)

[← API Reference Overview](README.md) | [Next: Built-in Functions →](builtin-functions.md)

Every Godot 3.x [Variant](https://docs.godotengine.org/en/3.6/classes/class_variant.html) type is supported in JavaScript.

---

## Universal Operator & Utility Helpers

All Godot value-type classes (`Vector2`, `Rect2`, `Vector3`, `Transform2D`, `Plane`, `Quat`, `AABB`, `Basis`, `Transform`, `Color`, `NodePath`, `RID`) provide:

| Method | Equivalent GDScript |
|---|---|
| `a.add(b)` | `a + b` |
| `a.sub(b)` | `a - b` |
| `a.mul(b)` | `a * b` (supports scalar or compatible type) |
| `a.div(b)` | `a / b` |
| `a.neg()` | `-a` |
| `a.eq(b)` | `a == b` |
| `a.clone()` | Independent value copy |
| `a.toString()` | `str(a)` |

---

## 1–4. Primitives (`NIL`, `bool`, `int`, `float`, `String`)

Official docs: [bool](https://docs.godotengine.org/en/3.6/classes/class_bool.html), [int](https://docs.godotengine.org/en/3.6/classes/class_int.html), [float](https://docs.godotengine.org/en/3.6/classes/class_float.html), [String](https://docs.godotengine.org/en/3.6/classes/class_string.html).

```javascript
const empty = null;          // TYPE_NIL
const flag = true;           // TYPE_BOOL
const count = 42;            // TYPE_INT
const ratio = 3.14;          // TYPE_REAL (float)
const label = "GodotJS";     // TYPE_STRING

console.log(godot.typeof(empty), godot.typeof(flag), godot.typeof(count), godot.typeof(ratio), godot.typeof(label));
```

---

## 5. `Vector2`
Official docs: [Vector2](https://docs.godotengine.org/en/3.6/classes/class_vector2.html).
Constants: `ZERO`, `ONE`, `INF`, `LEFT`, `RIGHT`, `UP`, `DOWN`.

```javascript
const v = new Vector2(3, 4);
const u = Vector2.UP.mul(100);
console.log(v.length(), v.normalized().toString(), v.add(u).distance_to(Vector2.ZERO));
```

## 6. `Rect2`
Official docs: [Rect2](https://docs.godotengine.org/en/3.6/classes/class_rect2.html).

```javascript
const rect = new Rect2(10, 20, 100, 50);
console.log(rect.has_point(new Vector2(25, 30))); // true
console.log(rect.grow(5).size.toString());
```

## 7. `Transform2D`
Official docs: [Transform2D](https://docs.godotengine.org/en/3.6/classes/class_transform2d.html).
Constants: `IDENTITY`, `FLIP_X`, `FLIP_Y`.

```javascript
const t2 = new Transform2D(PI / 4, new Vector2(100, 50));
const worldPt = t2.xform(new Vector2(10, 0));
console.log(worldPt.toString(), t2.affine_inverse().xform(worldPt).toString());
```

---

## 8. `Vector3`
Official docs: [Vector3](https://docs.godotengine.org/en/3.6/classes/class_vector3.html).
Constants: `ZERO`, `ONE`, `INF`, `LEFT`, `RIGHT`, `UP`, `DOWN`, `FORWARD`, `BACK`.

```javascript
const a = new Vector3(1, 0, 0);
const b = new Vector3(0, 1, 0);
console.log(a.cross(b).toString()); // (0, 0, 1)
console.log(a.dot(b), Vector3.UP.mul(9.8).toString());
```

## 9. `Plane`
Official docs: [Plane](https://docs.godotengine.org/en/3.6/classes/class_plane.html).
Constants: `PLANE_YZ`, `PLANE_XZ`, `PLANE_XY`.

```javascript
const ground = new Plane(Vector3.UP, 0);
console.log(ground.distance_to(new Vector3(0, 5, 0))); // 5
```

## 10. `Quat`
Official docs: [Quat](https://docs.godotengine.org/en/3.6/classes/class_quat.html).
Constants: `IDENTITY`.

```javascript
const q = new Quat(new Vector3(0, 1, 0), PI / 2);
console.log(q.get_euler().toString());
```

## 11. `AABB`
Official docs: [AABB](https://docs.godotengine.org/en/3.6/classes/class_aabb.html).

```javascript
const box = new AABB(new Vector3(0, 0, 0), new Vector3(2, 2, 2));
console.log(box.has_point(new Vector3(1, 1, 1)), box.get_area());
```

## 12. `Basis`
Official docs: [Basis](https://docs.godotengine.org/en/3.6/classes/class_basis.html).
Constants: `IDENTITY`, `FLIP_X`, `FLIP_Y`, `FLIP_Z`.

```javascript
const basis = new Basis(Vector3.UP, PI / 2);
console.log(basis.xform(Vector3.FORWARD).toString());
```

## 13. `Transform`
Official docs: [Transform](https://docs.godotengine.org/en/3.6/classes/class_transform.html).
Constants: `IDENTITY`, `FLIP_X`, `FLIP_Y`, `FLIP_Z`.

```javascript
const t3 = new Transform(Basis.IDENTITY, new Vector3(0, 2, -5));
console.log(t3.translated(new Vector3(1, 0, 0)).origin.toString());
```

---

## 14. `Color`
Official docs: [Color](https://docs.godotengine.org/en/3.6/classes/class_color.html).
Helpers: `Color8(r, g, b, a)`, `ColorN(name, alpha)`, named constants (`Color.red`, `Color.white`, `Color.transparent`, etc.).

```javascript
const c1 = new Color(0.2, 0.6, 1.0, 1.0);
const c2 = Color8(255, 128, 0, 255);
const c3 = ColorN("cornflower", 0.8);
console.log(c1.to_html(), c2.darkened(0.2).toString(), c3.a);
```

## 15. `NodePath`
Official docs: [NodePath](https://docs.godotengine.org/en/3.6/classes/class_nodepath.html).

```javascript
const np = new NodePath("HUD/ScoreLabel:text");
console.log(np.get_name_count(), np.get_subname(0)); // 2, "text"
```

## 16. `RID`
Official docs: [RID](https://docs.godotengine.org/en/3.6/classes/class_rid.html).

```javascript
const rid = new RID();
console.log(rid.get_id());
```

## 17. `GodotObject` (`TYPE_OBJECT`)
Official docs: [Object](https://docs.godotengine.org/en/3.6/classes/class_object.html).

```javascript
const obj = new Node();
console.log(obj.get_class(), obj.get_instance_id());
obj.free();
```

---

## 18–19. `Dictionary` & `Array`
Official docs: [Dictionary](https://docs.godotengine.org/en/3.6/classes/class_dictionary.html), [Array](https://docs.godotengine.org/en/3.6/classes/class_array.html).

Plain JS objects convert seamlessly to/from `Dictionary`, and JS arrays convert seamlessly to/from `Array`:

```javascript
const dict = { name: "Hero", hp: 100, pos: new Vector2(10, 20) };
const arr = [1, 2, 3, "four"];
console.log(var2str(dict), len(arr));
```

---

## 20–26. Packed / Pool Arrays (All 7 Types)

| Godot Type | JS Representation / Helper | Official Doc |
|---|---|---|
| `PoolByteArray` | `PoolByteArray(...)` / `Uint8Array` | [PoolByteArray](https://docs.godotengine.org/en/3.6/classes/class_poolbytearray.html) |
| `PoolIntArray` | `PoolIntArray(...)` / `Int32Array` | [PoolIntArray](https://docs.godotengine.org/en/3.6/classes/class_poolintarray.html) |
| `PoolRealArray` | `PoolRealArray(...)` / `Float32Array` | [PoolRealArray](https://docs.godotengine.org/en/3.6/classes/class_poolrealarray.html) |
| `PoolStringArray` | `PoolStringArray(...)` / `string[]` | [PoolStringArray](https://docs.godotengine.org/en/3.6/classes/class_poolstringarray.html) |
| `PoolVector2Array` | `PoolVector2Array(...)` / `Vector2[]` | [PoolVector2Array](https://docs.godotengine.org/en/3.6/classes/class_poolvector2array.html) |
| `PoolVector3Array` | `PoolVector3Array(...)` / `Vector3[]` | [PoolVector3Array](https://docs.godotengine.org/en/3.6/classes/class_poolvector3array.html) |
| `PoolColorArray` | `PoolColorArray(...)` / `Color[]` | [PoolColorArray](https://docs.godotengine.org/en/3.6/classes/class_poolcolorarray.html) |

```javascript
const bytes = PoolByteArray([0xDE, 0xAD, 0xBE, 0xEF]);
const ints = PoolIntArray([1, 2, 3, 4]);
const floats = PoolRealArray([0.5, 1.5, 2.5]);
const strings = PoolStringArray(["alpha", "beta", "gamma"]);
const pts2 = PoolVector2Array([new Vector2(0, 0), new Vector2(10, 0), new Vector2(0, 10)]);
const pts3 = PoolVector3Array([Vector3.ZERO, Vector3.RIGHT, Vector3.UP]);
const colors = PoolColorArray([Color.red, Color.green, Color.blue]);
```

*(Note: `int` and `float` are separate Variant types in Godot 3.x, making 27 total Variant types: `NIL` + 4 primitives + 12 value/engine types + `OBJECT` + 2 collections + 7 `Pool*Array` types = 27.)*

---

[← API Reference Overview](README.md) | [Next: Built-in Functions →](builtin-functions.md)
