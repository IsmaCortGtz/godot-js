# Quickstart: TypeScript

[← Quickstart: JavaScript](quickstart-javascript.md) | [Next: GDScript to JS/TS →](../guides/gdscript-to-js.md)

GodotJS ships a **built-in C++ TypeScript-to-JavaScript transpiler (`TSTranspiler`)** directly inside the engine. You can write `.ts` and `.mts` scripts with **zero npm packages, zero `tsc` build step, and zero bundlers**.

---

## How It Works

- `.ts` and `.mts` files are transpiled on the fly in C++ when loaded in the editor or at runtime.
- **1:1 Line Numbers:** The transpiler preserves original line numbers so runtime stack traces point directly to the real line in your `.ts` file.
- **Instant Export:** During export (`EditorExportJS`), `.ts` and `.mts` files are automatically pre-transpiled and prefixed with `// @godot-ts-compiled` so exported games skip transpilation at startup.
- **Declaration Files Ignored:** `*.d.ts` files are automatically ignored by the resource loader and excluded from exported PCKs.

---

## Supported TypeScript Syntax

| Feature | Supported |
|---|---|
| Type annotations (`x: number`, return types) | Yes |
| `interface` and `type` aliases | Yes |
| `enum` (numeric and string) | Yes |
| `declare` ambient statements | Yes |
| `import type { ... }` / `export type { ... }` | Yes |
| Generics (`<T>`, `this.$<Label>("Score")`) | Yes |
| Type assertions (`x as Node2D`, `satisfies`) | Yes |
| Non-null assertion (`label!`) | Yes |
| Access modifiers (`public`, `private`, `protected`, `readonly`, `override`) | Yes |
| Constructor parameter properties (`constructor(private speed: number)`) | Yes |
| Godot decorators (`@tool`, `@class_name`, `@icon`, `@export`, `@onready`, `@signal`, `@rpc`, `@rset`) | Yes |

---

## Complete TypeScript Example

```typescript
export enum GamePhase {
    Playing,
    Paused,
    GameOver,
}

export interface ScorePayload {
    score: number;
    high_score: number;
}

@class_name("GameState")
export default class GameState extends Node {
    @signal("score", "high_score")
    score_updated;

    @export
    max_score: number = 9999;

    @export({ type: TYPE_REAL, hint: PROPERTY_HINT_RANGE, hint_string: "10,300,1" })
    round_duration: number = 60.0;

    @onready("HUD/ScoreLabel")
    score_label!: Label;

    public score: number = 0;
    public high_score: number = 0;
    private phase: GamePhase = GamePhase.Playing;

    _ready(): void {
        console.log("Game started in phase:", this.phase);
    }

    public add_score(points: number): ScorePayload {
        this.score = clamp(this.score + points, 0, this.max_score);
        if (this.score > this.high_score) {
            this.high_score = this.score;
        }
        this.emit_signal("score_updated", this.score, this.high_score);
        return { score: this.score, high_score: this.high_score };
    }
}
```

---

## Godot TypeScript Decorators

| Decorator | Equivalent JS Static Field | Equivalent GDScript |
|---|---|---|
| `@tool` | `static tool = true;` | `tool` |
| `@class_name("Player")` | `static class_name = "Player";` | `class_name Player` |
| `@icon("res://icon.png")` | `static icon = "res://icon.png";` | `icon("res://icon.png")` |
| `@export` | `static exports = { x: ... };` | `export var x` (infers type from TS annotation) |
| `@export(TYPE_REAL)` | `static exports = { x: { type: TYPE_REAL } };` | `export(float) var x` |
| `@export({ type, hint, hint_string })` | `static exports = { x: { ... } };` | `export(float, 0, 100, 1) var x` |
| `@onready("HUD/Label")` | `static onready = { label: "HUD/Label" };` | `onready var label = $HUD/Label` |
| `@signal("a", "b")` | `static signals = { sig: ["a", "b"] };` | `signal sig(a, b)` |
| `@rpc(RPC_MODE_PUPPET)` | `static rpc = { fn: RPC_MODE_PUPPET };` | `puppet func fn()` |
| `@rset(RPC_MODE_PUPPET)` | `static rset = { v: RPC_MODE_PUPPET };` | `puppet var v` |

See [JS/TS Runtime Helpers and Decorators](../api/js-runtime-and-decorators.md) for detailed examples of every decorator.

---

## Generating `godot.d.ts` and `tsconfig.json`

To get full IDE autocomplete and type checking in VSCode, Neovim, WebStorm, or any TypeScript LSP:

1. In the Godot Editor, open **Project → Tools**.
2. Click **Generate TypeScript Definitions (`godot.d.ts`)**.
3. Click **Generate `tsconfig.json` / `jsconfig.json`**.

You can also generate `godot.d.ts` programmatically from any script:

```typescript
generate_dts("res://godot.d.ts");
```

The generated `godot.d.ts` covers **every** `ClassDB` class, all 27 `Variant` types, all 26 singletons, all `GlobalConstants`, all built-in functions, and all GodotJS runtime helpers.

---

[← Quickstart: JavaScript](quickstart-javascript.md) | [Next: GDScript to JS/TS →](../guides/gdscript-to-js.md)
