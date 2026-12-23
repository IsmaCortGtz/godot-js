# Built-in Functions (All Global Functions)

[← Variant Types](variant-types.md) | [Next: Engine Singletons →](engine-singletons.md)

GodotJS implements all **~88 GDScript global built-in functions** in C++ (`JSBuiltinFuncs`) and exposes them globally and under `godot.*`.

Official reference: [Godot 3.6 `@GDScript` Built-in Functions](https://docs.godotengine.org/en/3.6/classes/class_@gdscript.html).

---

## Trigonometry & Hyperbolic

`sin`, `cos`, `tan`, `sinh`, `cosh`, `tanh`, `asin`, `acos`, `atan`, `atan2`

```javascript
console.log(sin(PI / 2), cos(0), tan(PI / 4));
console.log(sinh(0), cosh(0), tanh(0));
console.log(asin(1), acos(1), atan(1), atan2(1, 1));
```

## Exponentials, Roots & Modulo

`sqrt`, `pow`, `exp`, `log`, `fmod`, `fposmod`, `posmod`

```javascript
console.log(sqrt(16), pow(2, 8), exp(1), log(exp(2)));
console.log(fmod(-5.5, 2), fposmod(-5.5, 2), posmod(-5, 3));
```

## Rounding, Sign & Clamping

`floor`, `ceil`, `round`, `abs`, `sign`, `min`, `max`, `clamp`, `wrapi`, `wrapf`, `nearest_po2`, `stepify`, `decimals`, `step_decimals`

```javascript
console.log(floor(2.9), ceil(2.1), round(2.5), abs(-7), sign(-7));
console.log(min(3, 9), max(3, 9), clamp(15, 0, 10));
console.log(wrapi(5, 0, 4), wrapf(4.5, 0.0, 4.0));
console.log(nearest_po2(300), stepify(3.14159, 0.05));
console.log(decimals(0.0125), step_decimals(0.01));
```

## Floating-Point Predicates

`is_nan`, `is_inf`, `is_equal_approx`, `is_zero_approx`

```javascript
console.log(is_nan(NAN), is_inf(INF));
console.log(is_equal_approx(0.1 + 0.2, 0.3), is_zero_approx(1e-8));
```

## Interpolation & Curves

`lerp`, `lerp_angle`, `inverse_lerp`, `range_lerp`, `smoothstep`, `ease`, `move_toward`, `dectime`

```javascript
console.log(lerp(0, 100, 0.25));                    // 25
console.log(lerp(Vector2.ZERO, Vector2.ONE, 0.5));  // (0.5, 0.5)
console.log(lerp_angle(0, TAU * 0.9, 0.5));
console.log(inverse_lerp(10, 20, 15));              // 0.5
console.log(range_lerp(5, 0, 10, 0, 100));          // 50
console.log(smoothstep(0, 1, 0.5));
console.log(ease(0.5, 2.0));
console.log(move_toward(0, 10, 3));                 // 3
console.log(dectime(10, 2, 0.5));                   // 9
```

## Random Numbers

`randomize`, `randi`, `randf`, `rand_range`, `seed`, `rand_seed`

```javascript
randomize();
const i = randi();
const f = randf();                  // [0.0, 1.0]
const r = rand_range(10, 20);       // [10.0, 20.0]

seed(12345);
const [val, nextSeed] = rand_seed(12345);
console.log(i, f, r, val, nextSeed);
```

## Angles, Audio & Polar Coordinates

`deg2rad`, `rad2deg`, `linear2db`, `db2linear`, `polar2cartesian`, `cartesian2polar`

```javascript
console.log(deg2rad(180), rad2deg(PI));
console.log(linear2db(0.5), db2linear(-6.0));
const cart = polar2cartesian(10, PI / 4);
const polar = cartesian2polar(cart.x, cart.y);
console.log(cart.toString(), polar.toString());
```

## Types, Objects & Reflection

`godot.typeof`, `type_exists`, `convert`, `weakref`, `funcref`, `instance_from_id`, `is_instance_valid`, `len`, `hash`, `deep_equal`

```javascript
console.log(godot.typeof(42) === TYPE_INT);         // true
console.log(type_exists("Node2D"));                 // true
console.log(convert("42", TYPE_INT));               // 42

const node = new Node();
const wr = weakref(node);
const ref = funcref(node, "get_name");
console.log(is_instance_valid(node), instance_from_id(node.get_instance_id()) === node);
console.log(len("hello"), hash({ a: 1 }), deep_equal([1, 2], [1, 2]));
node.free();
```

## Text, Characters & Console Printing

`char`, `ord`, `str`, `print`, `printt`, `prints`, `printerr`, `printraw`, `print_debug`, `push_error`, `push_warning`

```javascript
console.log(char(65), ord("A")); // "A", 65
console.log(str("HP:", 100, " ", new Vector2(1, 2)));
print("Hello", "world");
printt("col1", "col2");
prints("a", "b", "c");
printerr("Error stream output");
printraw("No newline ");
print_debug("Debug trace");
push_warning("Low memory warning");
push_error("Fatal state error");
```

## Serialization & JSON

`var2str`, `str2var`, `var2bytes`, `bytes2var`, `inst2dict`, `dict2inst`, `validate_json`, `parse_json`, `to_json`

```javascript
const encoded = var2str(new Vector2(3, 4));
const decoded = str2var(encoded);

const bytes = var2bytes({ score: 99 });
const restored = bytes2var(bytes);

const jsonStr = to_json({ player: "Ada", level: 5 });
console.log(validate_json(jsonStr)); // "" (valid)
console.log(parse_json(jsonStr).player);

const n = new Node();
const dict = inst2dict(n);
const recreated = dict2inst(dict);
```

## Colors, Ranges & Resources

`Color8`, `ColorN`, `range`, `load`, `preload`

```javascript
const orange = Color8(255, 165, 0, 255);
const cyan = ColorN("cyan", 0.9);
const nums = range(0, 10, 2);           // [0, 2, 4, 6, 8]
const scene = preload("res://scenes/Main.tscn");
const tex = load("res://icon.png");
```

## Async & Tooling Globals

`to_signal`, `yield`, `generate_dts`

```javascript
await to_signal(tree.create_timer(0.5), "timeout");
generate_dts("res://godot.d.ts");
```

---

[← Variant Types](variant-types.md) | [Next: Engine Singletons →](engine-singletons.md)
