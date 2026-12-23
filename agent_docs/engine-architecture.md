# Godot 3.x Engine Architecture

Technical overview of the `godot-js-engine/` (`3.7.dev`, branch `3.x`) submodule for AI agents working on engine modules, platforms, or bindings.

## Layered Directory Architecture

Godot 3.x enforces a strict bottom-up dependency order:

| Layer | Path | Responsibility |
|---|---|---|
| **Core** | `core/` | `Object`, `ObjectDB`, `Reference`/`Ref<T>`, `Variant`, `ClassDB`, `String`/`StringName`, containers (`Vector`, `List`, `Map`, `HashMap`, `Set`), `FileAccess`/`DirAccess`, `ResourceLoader`/`Saver`, `ScriptLanguage`/`Script`/`ScriptInstance`, `Engine`, `GlobalConstants`, math. |
| **Servers** | `servers/` | Low-level headless subsystems accessed via `RID`s: `VisualServer`, `AudioServer`, `PhysicsServer`, `Physics2DServer`, `NavigationServer`, `Navigation2DServer`, `ARVRServer`, `CameraServer`. |
| **Scene** | `scene/` | High-level node hierarchy (`Node`, `SceneTree`, `Viewport`, `Node2D`, `Spatial`, `Control`), `Resource` subclasses, `PackedScene`, `TextEdit`/`SyntaxHighlighter`. |
| **Drivers** | `drivers/` | Concrete backends (`gles2`, `gles3`, `alsa`, `pulseaudio`, `unix`, `windows`, `png`, `bullet`, etc.). |
| **Platform** | `platform/` | Target-OS glue (`x11`, `windows`, `osx`, `android`, `iphone`, `javascript`, `uwp`, `server`): entry point, `OS` subclass, GL context, input/joypad mapping, export plugins. |
| **Modules** | `modules/` | Pluggable engine features and scripting languages (e.g., `modules/javascript/`, `modules/gdscript/`, `modules/mono/`). Discovered automatically by SCons via `config.py` + `SCsub`. |
| **Editor** | `editor/` | Compiled **only** when `tools=yes` (`#ifdef TOOLS_ENABLED`). Houses `EditorNode`, `EditorPlugin`, `EditorExport`, `EditorFileSystem`, `ScriptEditor`, `EditorSettings`. |
| **Main** | `main/` | Orchestrates boot (`Main::setup` / `Main::setup2`), scene start (`Main::start`), per-frame iteration (`Main::iteration`), and teardown (`Main::cleanup`). |
| **Thirdparty** | `thirdparty/` | Vendored external C/C++ libraries (e.g., `thirdparty/quickjs/`). |

## Boot, Main Loop, and Teardown

1. **Platform Entry (`platform/<p>/godot_<p>.cpp`)** instantiates `OS_<p>` and calls `Main::setup(execpath, argc, argv)`.
2. **`Main::setup()`** initializes core singletons, `OS`, `GlobalConstants`, `ClassDB`, `ResourceLoader`/`Saver`, drivers, and `Engine::Singleton` registrations.
3. **`Main::setup2()`** registers built-in types, server singletons, and calls `register_module_types()` — which invokes `register_javascript_types()`.
4. **`Main::start()`** initializes `ScriptServer::init_languages()` (creating `QuickJSBinder` runtime/context and dynamically binding all `ClassDB` classes, `Variant` types, singletons, constants, and built-in functions), then loads the main scene or launches the editor (`EditorNode`).
5. **`Main::iteration()`** runs each frame: polls OS input, advances `PhysicsServer`/`Physics2DServer`, calls `ScriptServer::frame()` (drains QuickJS timers/microtasks), processes `SceneTree` idle/physics steps, renders via `VisualServer`.
6. **`Main::cleanup()`** runs in reverse order: unloads `SceneTree` and scripts, calls `ScriptServer::finish_languages()`, calls `unregister_module_types()`, frees singletons, and destroys `ObjectDB`.

> **Shutdown safety invariant:** During `Main::cleanup()`, Godot objects can already be tearing down when a QuickJS GC finalizer runs. Never call `Ref::unreference()` / `memdelete()` on Godot objects from QuickJS finalizers when `binder->shutting_down` is true.

## Core Object & Type Internals

### `Object`, `ObjectID`, and `ObjectDB`
- Every engine object inherits `Object` (`core/object.h`).
- Every live `Object` receives a unique `ObjectID` tracked in `ObjectDB`. Use `ObjectDB::get_instance(id)` to check liveness safely — it returns `nullptr` once the object is freed.
- `Object::_script_instance_bindings[MAX_SCRIPT_INSTANCE_BINDINGS]` stores one opaque `void *` slot per `ScriptLanguage` index.
- **`modules/javascript` invariant:** Store the integer `ObjectID` (cast to `void *`) in `_script_instance_bindings`, **not** a raw `JSObjectBinding *` pointer. Resolve live wrappers via `HashMap<ObjectID, JSObjectBinding *> live_bindings`. This prevents dangling-pointer crashes when QuickJS collects a wrapper for a still-alive Godot object.

### `Reference` vs. Manual Lifetime
- `Reference` subclasses (`File`, `Directory`, `Resource`, `PackedScene`, `ConfigFile`, etc.) use atomic reference counting via `reference()` / `unreference()` and `Ref<T>`.
- Non-`Reference` objects (`Node`, raw `Object`) must be freed with `queue_free()` / `free()` (or owned by the `SceneTree`).

### `Variant` (27 Types)
- Discriminated union (`core/variant.h`) covering `NIL`, `BOOL`, `INT`, `REAL`, `STRING`, `VECTOR2`, `RECT2`, `VECTOR3`, `TRANSFORM2D`, `PLANE`, `QUAT`, `AABB`, `BASIS`, `TRANSFORM`, `COLOR`, `NODE_PATH`, `_RID`, `OBJECT`, `DICTIONARY`, `ARRAY`, and all 7 `POOL_*_ARRAY` types.
- Exposes `Variant::construct()`, `get_property_list()`, `get_method_list()`, and `get_constants_for_type()`.

### `ClassDB` & `Engine::Singleton`
- `ClassDB` (`core/class_db.h`) stores runtime reflection metadata for every engine class: inheritance, methods (`MethodInfo`), properties (`PropertyInfo`), signals, integer constants, enums, and `APIType`.
- Several core classes are registered in `ClassDB` with a leading underscore (`_File`, `_Directory`, `_Thread`, `_Mutex`, `_Semaphore`, `_OS`, `_Engine`, `_JSON`, `_ResourceLoader`, `_ResourceSaver`, `_Geometry`, `_Marshalls`, `_ClassDB`).
- `Engine::get_singleton()->get_singletons()` (`core/engine.h`) lists all active engine singletons.

## SCons Build System

- `SConstruct` discovers all `platform/*/detect.py` and `modules/*/config.py` files automatically.
- Key flags:
  - `platform=x11` (or `windows`, `osx`, `android`, `iphone`, `javascript`, `server`, or a custom platform).
  - `tools=yes` builds the editor (`TOOLS_ENABLED` defined, compiles `modules/*/editor/*.cpp`).
  - `tools=no` builds export templates (omits `editor/` and `modules/*/editor/`).
  - `target=release_debug` (debug template / editor) or `target=release` (production release template).
  - `debug_symbols=no linker=gold -j4` prevents OOM linking on ~8 GiB RAM machines.
- Module `config.py` contract: `can_build(env, platform)`, `configure(env)`, `get_doc_classes()`, `get_doc_path()`.
- Module `SCsub` receives `env` and `env_modules`; clone `env_modules` before mutating `CPPPATH`/`CPPDEFINES`, and isolate thirdparty C sources with `disable_warnings()`.
