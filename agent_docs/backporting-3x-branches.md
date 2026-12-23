# Backporting to Godot 3.x Branches (`3.6` → `3.0`)

Verified compatibility matrix, unified `js_compat.h` design, and status for running `modules/javascript/` + `thirdparty/quickjs/` across **all** Godot `3.*` branches in `IsmaCortGtz/godot-js-engine`.

> **Active development:** Continue developing new features on **`3.x`**. When propagating updates to `3.6`–`3.0`, keep the module self-contained inside `modules/javascript/` and `thirdparty/quickjs/` without editing Godot core files.

## Completed Multi-Branch Status

All `3.6`–`3.0` branches are based directly on Godot's **latest official `*-stable` tag** (while `3.x` stays on `3.7.dev`). Every branch compiles cleanly and passes **`=== Suite Finished: 64 passed, 0 failed ===`** with exit code `0`:

| Branch | Official Base | `VERSION_FULL_CONFIG` | Status |
|---|---|---|---|
| `3.x` | `upstream/3.x` (`3.7.dev`) | `3.7.dev` | Verified (`64 passed, 0 failed`) |
| `3.6` | `3.6.3-stable` | `3.6.3.stable` | Verified (`64 passed, 0 failed`) |
| `3.5` | `3.5.3-stable` | `3.5.3.stable` | Verified (`64 passed, 0 failed`) |
| `3.4` | `3.4.5-stable` | `3.4.5.stable` | Verified (`64 passed, 0 failed`) |
| `3.3` | `3.3.4-stable` | `3.3.4.stable` | Verified (`64 passed, 0 failed`) |
| `3.2` | `3.2.3-stable` | `3.2.3.stable` | Verified (`64 passed, 0 failed`) |
| `3.1` | `3.1.2-stable` | `3.1.2.stable` | Verified (`64 passed, 0 failed`) |
| `3.0` | `3.0.6-stable` | `3.0.6.stable` | Verified (`64 passed, 0 failed`) |

## Verified API Compatibility Matrix

| Engine API / Feature | `3.x` (3.7.dev) | `3.6` | `3.5` | `3.4` | `3.3` | `3.2` | `3.1` | `3.0` |
|---|---|---|---|---|---|---|---|---|
| **C++ standard (`SConstruct`)** | `c++17` | `c++14` | `c++14` | `c++14` | `c++14` | `c++14` | `c++03/11` | `c++03/11` |
| **`ResourceFormatLoader::load`** | 4-arg | 4-arg | **3-arg** | **3-arg** | **3-arg** | **3-arg** | **3-arg** | **3-arg** |
| **`ResourceFormatLoader/Saver` base** | `Reference` | `Reference` | `Reference` | `Reference` | `Reference` | `Reference` | `Reference` | **Raw ptr** |
| **`ScriptLanguage::complete_code`** | `Option` | `Option` | `Option` | `Option` | `Option` | `Option` | **`List<String>`** | **`List<String>`** |
| **`Variant::deep_equal`** | **3-arg** | **2-arg** | **2-arg** | **ABSENT** | **ABSENT** | **ABSENT** | **ABSENT** | **ABSENT** |
| **`Variant::get_array_size`** | YES | **NO** | **NO** | **NO** | **NO** | **NO** | **NO** | **NO** |
| **`Variant::get_object_instance_id`** | YES | YES | YES | YES | **NO** | **NO** | **NO** | **NO** |
| **`EDITOR_GET_CACHED`** | **YES** | **NO** | **NO** | **NO** | **NO** | **NO** | **NO** | **NO** |
| **`SyntaxHighlighter::get_name()`** | `const` | `const` | `const` | `const` | `const` | `const` | **non-`const`** | **ABSENT** |
| **`core/io/multiplayer_api.h` (`RPCMode`)** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **`ERR_PRINT` / `WARN_PRINT` with `String`** | YES | YES | YES | YES | YES | YES | **Use `ERR_PRINTS`** | **Use `ERR_PRINTS`** |
| **`String::substr(pos)` (1-arg)** | YES | YES | YES | YES | YES | YES | **2-arg only** | **2-arg only** |
| **`Math::lerp_angle` / `move_toward` / `posmod` / `is_zero_approx`** | YES | YES | YES | YES | YES | YES | **ABSENT** | **ABSENT** |
| **`Math::smoothstep`** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **`Object::has_signal` / `Object::to_string`** | YES | YES | YES | YES | YES | YES | **ABSENT** | **ABSENT** |
| **`Node::get_node_or_null`** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **`Variant::get_constants_for_type`** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **`Vector::write[]`** | YES | YES | YES | YES | YES | YES | YES | **Use `ptrw()[]`** |
| **`Set::empty()`** | YES | YES | YES | YES | YES | YES | YES | **Use `size() == 0`** |
| **`Script::is_valid()`** | YES | YES | YES | YES | YES | YES | YES | **Cast to `JSScript`** |
| **`env.disable_warnings()` in `SCsub`** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **`config.py` `can_build` arity** | 2-arg | 2-arg | 2-arg | 2-arg | 2-arg | 2-arg | 2-arg | **1-arg** (`*args`) |
| **`SceneTree::quit(exit_code)`** | YES | YES | YES | YES | YES | YES | **0-arg** | **0-arg** |
| **`--audio-driver Dummy` CLI flag** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** (alerts) |

## Unified Compatibility Shim (`modules/javascript/js_compat.h`)

A single `js_compat.h` header gated on `core/version.h` keeps the **exact same `modules/javascript/` source tree** compiling across `3.0` through `3.x`:

- **Feature flags:** `JS_HAS_SYNTAX_HIGHLIGHTER`, `JS_HAS_VALIDATE_WARNINGS`, `JS_HAS_OBJECT_SET_INSTANCE_BINDING`, `JS_HAS_MULTIPLAYER_API`, `JS_HAS_COMPLETION_OPTION`, `JS_HAS_RES_LOAD_NO_SUBRESOURCE_CACHE`.
- **Error/Warning & Editor helpers:** `JS_ERR_PRINT`, `JS_WARN_PRINT`, `JS_ERR_FAIL_COND_MSG`, `JS_EDITOR_GET_COLOR`.
- **RPC compatibility:** `JS_RPCMode` + `JS_RPC_MODE_*` mapping `MultiplayerAPI::RPCMode` (3.1+) and `ScriptInstance::RPCMode` (3.0).
- **String/Math/Node/Object helpers:** `js_substr_from`, `js_trim_prefix`, `js_posmod`, `js_is_zero_approx`, `js_lerp_angle`, `js_move_toward`, `js_smoothstep`, `JS_NODE_GET_NODE_OR_NULL`, `js_object_to_string`, `js_object_has_signal`.
- **Variant helpers:** `js_variant_is_instance_valid`, `js_variant_deep_equal` (with recursive approx fallback), `js_get_variant_constants` (with explicit 3.0 constants including `Color(1, 1, 1, 0)` for `"transparent"` and `Transform(Basis(...), Vector3(0, 0, 0))`).
- **3.0 lifecycle & build quirks:**
  - `register_types.cpp` stores raw pointers for `ResourceFormatLoader/Saver` on `VERSION_MINOR < 1`.
  - `quickjs_binder.cpp` skips `set_script_instance_binding()` on `3.0` so `Object::~Object()` never dereferences cleared `ScriptServer` slots during shutdown (object safety still uses monotonic 64-bit `ObjectID` + `ObjectDB::get_instance()`).
  - `config.py` uses `def can_build(*args): return True`.
  - `SCsub` guards `disable_warnings()` with `hasattr()` (falling back to `-w` / `/w`) and adds `/std:c11` for MSVC QuickJS builds.
  - `tests/project.godot` uses `config_version=3` (accepted by 3.0–3.x).
  - `tests/test_runner.js` uses `OS.set_exit_code(...)` + `this.get_tree().quit()` with a `finished` guard.
  - Local builds on hosts without `libpulse-dev` pass `pulseaudio=no`; on `3.0`, omit `--audio-driver Dummy` when running tests.
