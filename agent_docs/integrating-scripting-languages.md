# Integrating New Scripting Languages into Godot 3.x

End-to-end engineering checklist for adding a scripting language module to Godot 3.x (`3.7.dev`) **without modifying Godot core files**.

## 1. Module Skeleton

Create `godot-js-engine/modules/<lang>/`:

```text
modules/<lang>/
├── config.py             # can_build(), configure(), get_doc_classes(), get_doc_path()
├── SCsub                 # Clones env_modules, adds *.cpp, gates editor/*.cpp on env["tools"]
├── register_types.h/.cpp # register_<lang>_types() / unregister_<lang>_types()
├── doc_classes/          # XML class reference (<Lang>Script.xml)
├── icons/                # icon_<lang>_script.svg (maps to <Lang>Script class icon)
└── editor/               # SyntaxHighlighter, EditorPlugin, EditorExportPlugin (tools=yes only)
```

> **Icon naming rule:** Godot maps `icon_j_s_script.svg` → `JSScript` and `icon_t_s_script.svg` → `TSScript` (lowercase snake_case split at every capital letter).

> **Name collision warning:** Do **not** name a script class `JavaScript` — `platform/javascript/api/javascript_singleton.h` already owns that class name.

## 2. Core Registration (`register_types.cpp`)

Inside `register_<lang>_types()`:
1. `ClassDB::register_class<MyScript>();`
2. Instantiate and register `ScriptLanguage` via `ScriptServer::register_language(lang)`.
3. Instantiate and register `ResourceFormatLoader` and `ResourceFormatSaver` via `ResourceLoader::add_resource_format_loader()` / `ResourceSaver::add_resource_format_saver()`.
4. Under `#ifdef TOOLS_ENABLED`:
   - `ScriptEditor::register_create_syntax_highlighter_function(MyHighlighter::create);`
   - `EditorNode::add_init_callback(_my_editor_init);` — inside that callback, register `EditorExportPlugin` and `EditorPlugin`.

Unregister everything in reverse order inside `unregister_<lang>_types()`.

## 3. Implement `ScriptLanguage` (`core/script_language.h`)

Key virtual methods:
- **Identity:** `get_name()`, `get_type()`, `get_extension()`, `get_recognized_extensions()`, `get_reserved_words()`, `get_comment_delimiters()`, `get_string_delimiters()`.
- **Lifecycle:** `init()`, `finish()`, `frame()` (drain event loops, timers, microtasks), `thread_enter()`/`thread_exit()`.
- **Factories:** `create_script()`, `make_template()`, `validate()`.
- **Global classes:** `handles_global_class_type()`, `get_global_class_name()`.
- **Instance bindings:** `alloc_instance_binding_data()`, `free_instance_binding_data()`, `refcount_incremented_instance_binding()`, `refcount_decremented_instance_binding()`.
- **Editor tooling:** `complete_code()` (returns `List<ScriptCodeCompletionOption>` + `r_call_hint`), `lookup_code()` (Ctrl+Click).
- **Sharing a runtime:** Multiple `ScriptLanguage` subclasses (like `JSScriptLanguage` and `TSScriptLanguage`) can share a single VM binder singleton while registering distinct extensions and icons.

## 4. Implement `Script` and `ScriptInstance`

### `Script`
- `can_instance()`: **MUST** return `tool || ScriptServer::is_scripting_enabled()` under `#ifdef TOOLS_ENABLED`! Otherwise gameplay scripts will run `_process` / `_physics_process` inside the editor viewport.
- `instance_create(Object *p_this)`: constructs and attaches your `ScriptInstance`.
- `get_source_code()` / `set_source_code()` / `reload()`.
- `is_tool()`, `get_instance_base_type()`, `inherits_script()`, `has_method()`, `get_script_method_list()`, `get_script_property_list()`, `get_script_signal_list()`, `get_property_default_value()`.
- `get_language()`: returns the owning `ScriptLanguage *`.

### `ScriptInstance`
- `set(name, value, r_valid)` / `get(name, r_valid)`.
- `call(method, args, argcount, r_error)`.
- `notification(what)`.
- `get_property_list()`, `get_method_list()`, `get_property_type()`.
- `get_rpc_mode(method)` / `get_rset_mode(variable)` returning `MultiplayerAPI::RPCMode`.
- `get_script()` / `get_owner()` / `get_language()`.

## 5. `ResourceFormatLoader` & `ResourceFormatSaver`

- **Critical signature match (Godot 3.6 / 3.x):**
  ```cpp
  virtual RES load(const String &p_path, const String &p_original_path = "", Error *r_error = nullptr, bool p_no_subresource_cache = false);
  ```
  Omitting the 4th parameter `p_no_subresource_cache` fails to override the virtual base method and causes **infinite recursion / SIGSEGV**.
- Filter out non-script companion files (e.g., ignore `*.d.ts` in `handles_type()` / `get_recognized_extensions()` / `load()`).
- Implement `get_dependencies()` so Godot tracks module imports and reimports/exports properly.

## 6. Editor Integration (`#ifdef TOOLS_ENABLED`)

- **Syntax Highlighter:** Subclass `SyntaxHighlighter` (`scene/gui/text_edit.h`). Read colors via `EDITOR_GET_CACHED(Color, "text_editor/highlighting/...")` on `3.x` (NOT `text_editor->get_color(...)`, which returns black for keys that only live in `EditorSettings`).
- **Tool Menu Items:** `EditorPlugin::add_tool_menu_item()` invokes `handler->call(callback, ud)` with **1 `Variant` argument** (`editor/editor_node.cpp:3020`). Always bind callbacks with `D_METHOD("_fn", "ud")` and accept `const Variant &p_ud`.
- **Export Plugin:** Subclass `EditorExportPlugin` (`_export_file()`). Call `skip()` to exclude files (e.g., `*.d.ts`) or `add_file(path, bytes, true)` to replace exported file bytes (e.g., pre-transpiled JS).
