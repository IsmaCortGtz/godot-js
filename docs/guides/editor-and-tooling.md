# Editor, Autocomplete, and Tooling

[← GDScript to JS/TS](gdscript-to-js.md) | [Next: Modules, Autoloads, and Interoperability →](modules-and-interoperability.md)

GodotJS integrates directly into the **Godot 3.x Script Editor** and export pipeline.

Official Godot reference: [Exporting Projects (Godot 3.6)](https://docs.godotengine.org/en/3.6/tutorials/export/exporting_projects.html).

---

## Built-in Script Editor Features

- **Dedicated Script Icons:** `JSScript` (`.js`, `.mjs`, `.jsc`) and `TSScript` (`.ts`, `.mts`).
- **JS/TS Syntax Highlighting:** Uses your active Godot editor color theme (`EditorSettings` `text_editor/highlighting/...`) including multi-line comments and template strings.
- **Context-Aware Autocompletion:**
  - Standard JavaScript built-ins & prototypes (`Array`, `String`, `Math`, `JSON`, `Promise`, `Object`, etc.)
  - Local object literals, variables, and inferred types
  - TypeScript interfaces, enums, and type annotations
  - ES module imports (`import { ... } from "./..."`)
  - Chained member access (`this.get_node("HUD").`)
  - Full Godot `ClassDB`, `Engine` singletons, and `Variant` methods/properties/constants
  - Current scene `NodePath`s inside `get_node()` / `$()`
  - Signals inside `connect()` / `emit_signal()` / `to_signal()`
  - `InputMap` action names inside `Input.is_action_*()`
  - Project `res://` file paths inside `load()` / `preload()` / `import`
  - **Live call parameter hints** while typing function arguments
  - **Ctrl+Click lookup** (`lookup_code`) to jump to symbol definitions / docs

---

## Generating `godot.d.ts`, `tsconfig.json`, and `jsconfig.json`

From the Godot Editor menu:

1. **Project → Tools → Generate TypeScript Definitions (`godot.d.ts`)**
2. **Project → Tools → Generate `tsconfig.json` / `jsconfig.json`**

The FileSystem dock refreshes automatically after generation.

You can also run the generator from code:

```javascript
generate_dts("res://godot.d.ts");
```

### What `tsconfig.json` and `jsconfig.json` Do

Neither file is needed by Godot at runtime — they exist purely for **external editors** (VSCode, VSCodium, Neovim `ts_ls`, WebStorm, etc.):

- **`tsconfig.json`** tells the TypeScript Language Server to include `godot.d.ts`, enable decorators (`experimentalDecorators: true`), skip emitting JS (`noEmit: true`), and provide full autocomplete & type checking for `.ts` files.
- **`jsconfig.json`** does the same for `.js` / `.mjs` files so you get full IntelliSense in plain JavaScript without installing a single npm package.

**Optional JS type checking in VSCode:** Add `// @ts-check` at the top of any `.js` file to get TypeScript diagnostics powered by `godot.d.ts` while keeping zero build steps.

---

## Exporting Games

`EditorExportJS` runs automatically when exporting any project:

1. **Declaration files excluded:** All `*.d.ts` files are skipped and never bundled into exported PCKs.
2. **Pre-transpiled TypeScript:** Every `.ts` / `.mts` file is transpiled to plain JS at export time and tagged with `// @godot-ts-compiled`. The original `res://` path is preserved so all scene references remain valid, and startup time is instant.

### CLI Export Commands (Linux)

```bash
# Debug export
./godot-js-engine/bin/godot.x11.opt.tools.64 --no-window --path basic-demo --export-debug "Linux/X11" basic-demo/build/star_collector_debug.x86_64

# Release export
./godot-js-engine/bin/godot.x11.opt.tools.64 --no-window --path basic-demo --export "Linux/X11" basic-demo/build/star_collector.x86_64
```

Make sure to add `*.d.ts,tsconfig.json,jsconfig.json,build/*` to **Exclude Filter** in your export preset (already configured in `basic-demo/export_presets.cfg`).

---

[← GDScript to JS/TS](gdscript-to-js.md) | [Next: Modules, Autoloads, and Interoperability →](modules-and-interoperability.md)
