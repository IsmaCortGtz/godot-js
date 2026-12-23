# Maintaining the JS/TS Module (`modules/javascript/`)

Internal architecture, critical invariants, and maintenance recipes for `godot-js-engine/modules/javascript/` and `godot-js-engine/thirdparty/quickjs/`.

## File Map

### Vendored Runtime (`thirdparty/quickjs/`)
Minimal **quickjs-ng v0.18.0** build (4 C files + headers + `LICENSE`):
- `quickjs.c`, `dtoa.c`, `libregexp.c`, `libunicode.c`.
- Compiled with `_GNU_SOURCE` and `QUICKJS_NG_BUILD`, warnings disabled.

### Module Sources (`modules/javascript/`)

| File | Responsibility |
|---|---|
| `config.py`, `SCsub` | Build integration, doc class registration (`JSScript`, `TSScript`), tools-only `editor/*.cpp` gating. |
| `register_types.h/.cpp` | Registers `JSScript`, `TSScript`, `JSScriptLanguage`, `TSScriptLanguage`, loaders/savers, highlighter, and editor plugin. |
| `quickjs_binder.h/.cpp` | Singleton QuickJS runtime/context, dynamic `ClassDB` binding, 27 `Variant` types + operator helpers, Engine singletons, `GlobalConstants`, `console.*`, timers/microtasks, `to_signal`/`yield` promises, ES module loader, object lifetime map. |
| `js_script.h/.cpp` | `JSScript`, `TSScript`, `JSScriptInstance`, `ResourceFormatLoader/Saver` (ignores `*.d.ts`), dependency scanning. |
| `js_script_language.h/.cpp` | `JSScriptLanguage` (`.js`, `.mjs`, `.jsc`) and `TSScriptLanguage` (`.ts`, `.mts`) sharing one `QuickJSBinder`. |
| `ts_transpiler.h/.cpp` | Zero-npm C++ TypeScript → JavaScript transpiler preserving 1:1 line numbers. Short-circuits files beginning with `// @godot-ts-compiled`. |
| `js_builtin_funcs.h/.cpp` | Self-contained C++ implementation of ~88 GDScript global built-in functions (zero dependency on `modules/gdscript`). |
| `dts_generator.h/.cpp` | Generates `godot.d.ts`, `tsconfig.json`, and `jsconfig.json`. |
| `js_code_completion.h/.cpp` | Context-aware autocomplete (JS built-ins, object literals, TS types/enums, imports, Godot API, scene `NodePath`s, signals, `InputMap` actions, `res://` paths, live call hints) + `lookup_code()`. |
| `editor/js_highlighter.h/.cpp` | JS/TS syntax highlighter using `EDITOR_GET_CACHED` + `TextEdit` multi-line regions. |
| `editor/js_editor_plugin.h/.cpp` | `EditorExportJS` (skips `*.d.ts`, pre-transpiles `.ts`/`.mts`) and `JSEditorPlugin` (**Project → Tools** menu items). |
| `tests/` | Automated Godot test project (`test_runner.js`, `ts_base.ts`, `ts_autoload.ts`, `gd_helper.gd`, `math_mod.js`). Expected result: `64 passed, 0 failed`. |

## Critical Invariants (Do Not Break)

These invariants come directly from previously fixed bugs:

1. **Object lifetime safety (`ObjectID`, never raw pointers):**
   - `Object::_script_instance_bindings[language_index]` stores integer `ObjectID` cast to `void *`, **never** a heap-allocated `JSObjectBinding *`.
   - Active JS wrappers are tracked in `HashMap<ObjectID, JSObjectBinding *> live_bindings`.
   - Finalizers verify `ObjectDB::get_instance(binding->instance_id) == binding->godot_obj` and skip `Reference::unreference()` when `binder->shutting_down` is true.
2. **Editor scripting gate (`can_instance()`):**
   - Under `#ifdef TOOLS_ENABLED`, `JSScript::can_instance()` must check `tool || ScriptServer::is_scripting_enabled()` so non-tool gameplay scripts never execute in the editor viewport.
3. **4-arg `ResourceFormatLoader::load()`:**
   - Must match `load(p_path, p_original_path, r_error, p_no_subresource_cache)` on 3.6/3.x to avoid infinite recursion / SIGSEGV.
4. **Variant constants registration order:**
   - Insert `variant_types[vt]` **before** binding `Variant::get_constants_for_type(vt, ...)` or static constants like `Vector2.UP` resolve to `undefined`.
5. **Reserved ECMAScript globals & leading-`_` classes:**
   - Never shadow `Object`, `JSON`, `Array`, `String`, `Number`, `Boolean`, `Math`, `Error`, `Map`, `Set`, `Promise`, etc. Expose `Object` → `GodotObject` and `JSON` → `GodotJSON` globally, and keep original names under `godot.*` / `"godot"`.
   - Keep leading-`_` `ClassDB` classes (`_File` → `File`, `_Directory` → `Directory`, `_OS` → `OS`, `_Engine` → `Engine`, `_JSON` → `GodotJSON`, etc.) registered under their real `ClassDB` name.
6. **ES-module subclass auto-registration:**
   - When `new SubClass()` is called on an imported ES-module subclass extending a Godot class, `_class_ctor()` auto-registers a `Ref<JSScript>` so signals, exports, and lifecycle hooks work identically to scene-attached scripts.
7. **Tool menu callback arity:**
   - `EditorPlugin::add_tool_menu_item()` always calls callbacks with **1 `Variant` argument**. `_generate_dts(const Variant &p_ud)` and `_generate_configs(const Variant &p_ud)` must accept it and call `EditorFileSystem::get_singleton()->scan_changes()` on success.
8. **Object.free() helper:**
   - `Object::free()` is not registered in `ClassDB`. Keep `_obj_free_helper` bound on `Object` prototype and emitted in `dts_generator.cpp`.

## Common Extension Recipes

- **Adding a GDScript built-in function:** Add enum entry, name, `call()` case, and `get_info()` metadata in `js_builtin_funcs.h/.cpp`; `quickjs_binder.cpp` and `dts_generator.cpp` pick it up automatically.
- **Updating `TSTranspiler`:** Edit `ts_transpiler.cpp`; preserve newline counts for every stripped type annotation so stack trace line numbers stay 1:1.
- **Updating `godot.d.ts` output:** Edit `dts_generator.cpp`, then regenerate `basic-demo/godot.d.ts` if public APIs changed.
- **Updating JS/TS autocomplete:** Edit `js_code_completion.cpp` and verify both `complete_code()` and `lookup_code()`.
- **Updating quickjs-ng:** Replace the 4 C files and headers in `thirdparty/quickjs/`, check `QUICKJS_NG_BUILD` defines in `SCsub`, and rebuild all 3 targets.

## Verification Protocol

After any change to `modules/javascript/` or `thirdparty/quickjs/`:
1. Build editor (`tools=yes`) and run `modules/javascript/tests` → must print `=== Suite Finished: 64 passed, 0 failed ===` and exit `0`.
2. If runtime/binding code changed (not only `editor/*`), also rebuild both export templates (`tools=no`, `release_debug` and `release`) and run `modules/javascript/tests` on **all three binaries**.
3. Smoke-test `basic-demo/` with `xvfb-run -a timeout 4s ./godot-js-engine/bin/godot.x11.opt.tools.64 --audio-driver Dummy --path basic-demo`.
4. Update matching human docs in `docs/` and run `npm --prefix docs run docs:build`.
