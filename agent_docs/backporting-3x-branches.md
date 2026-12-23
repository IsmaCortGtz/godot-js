# Backporting to Godot 3.x Branches (`3.6` → `3.0`)

Verified API compatibility matrix and porting strategy for moving `modules/javascript/` + `thirdparty/quickjs/` from **`3.x` (`3.7.dev`)** to older Godot `3.*` branches in `IsmaCortGtz/godot-js-engine`.

> **Current repo policy:** All active development lives on **`3.x`**. Do **not** push changes to `3.6`–`3.0` unless explicitly requested.

## Verified API Compatibility Matrix

Generated directly by inspecting the headers of each branch in `godot-js-engine/`:

| Engine API / Feature | `3.x` (3.7.dev) | `3.6` | `3.5` | `3.4` | `3.3` | `3.2` | `3.1` | `3.0` |
|---|---|---|---|---|---|---|---|---|
| **C++ standard (`SConstruct`)** | `c++17` | `c++14` | `c++14` | `c++14` | `c++14` | `c++14` | `c++03/11` | `c++03/11` |
| **`ResourceFormatLoader::load`** | 4-arg | 4-arg | **3-arg** | **3-arg** | **3-arg** | **3-arg** | **3-arg** | **3-arg** |
| **`ScriptLanguage::complete_code`** | `ScriptCodeCompletionOption` | `Option` | `Option` | `Option` | `Option` | `Option` | **`List<String>`** | **`List<String>`** |
| **`Variant::deep_equal`** | **3-arg** (`p_approximate`) | **2-arg** | **2-arg** | **ABSENT** | **ABSENT** | **ABSENT** | **ABSENT** | **ABSENT** |
| **`EDITOR_GET_CACHED`** | **YES** | **NO** | **NO** | **NO** | **NO** | **NO** | **NO** | **NO** |
| **`SyntaxHighlighter` & `ScriptEditor::register_create_syntax_highlighter_function`** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **`core/io/multiplayer_api.h` (`MultiplayerAPI::RPCMode`)** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **`Math::lerp_angle` & `Math::move_toward`** | YES | YES | YES | YES | YES | YES | **ABSENT** | **ABSENT** |
| **`Math::smoothstep`** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **`Variant::get_constants_for_type`** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **Module icons auto-discovery** | YES | YES | YES | YES | YES | YES | **NO** | **NO** |
| **`ScriptLanguage::get_global_class_name`** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **`Script::is_placeholder_fallback_enabled`** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **`ScriptLang::refcount_incremented_instance_binding`** | YES | YES | YES | YES | YES | YES | YES | **ABSENT** |
| **`Script::get_script_method_list`** | `Array _get_...` | `Array _get_...` | `Array _get_...` | `Array _get_...` | `Array _get_...` | `Array _get_...` | virtual `void` | virtual `void` |

## Effort Tiers

1. **Tier 1 — Very Easy (`3.6`):**
   - Replace `EDITOR_GET_CACHED` with `EDITOR_GET` in `editor/js_highlighter.cpp`.
   - Call 2-arg `deep_equal(other, 0)` instead of 3-arg in `js_builtin_funcs.cpp`.
   - Ensure no C++17-only syntax (structured bindings, `if constexpr`, `std::optional`) is used.
2. **Tier 2 — Easy (`3.5`, `3.4`, `3.3`, `3.2`):**
   - Everything in Tier 1, plus:
   - Drop 4th parameter `p_no_subresource_cache` from `ResourceFormatLoaderJSScript::load()` / `TSScript::load()`.
   - On `3.4`–`3.2`, provide a fallback recursive `Variant` equality helper for `JSBuiltinFuncs::DEEP_EQUAL` (since `Variant::deep_equal` does not exist).
3. **Tier 3 — Medium (`3.1`):**
   - Everything in Tier 2, plus:
   - Change `complete_code()` to populate `List<String>` instead of `List<ScriptCodeCompletionOption>`.
   - Implement inline fallbacks for `Math::lerp_angle` and `Math::move_toward` in `js_builtin_funcs.cpp`.
   - Adapt `Script::get_script_method_list()` virtual signature if needed.
   - Do not rely on automatic module icon loading (or register icons in `editor_themes.cpp`).
4. **Tier 4 — High / Optional (`3.0`):**
   - Everything in Tier 3, plus:
   - Replace `#include "core/io/multiplayer_api.h"` and `MultiplayerAPI::RPCMode` with `Object::RPCMode` / `ScriptInstance::RPCMode`.
   - Guard/omit `JSSyntaxHighlighter`, `get_global_class_name`, `is_placeholder_fallback_enabled`, `refcount_incremented_instance_binding`, and `Variant::get_constants_for_type`.
   - Implement inline fallback for `Math::smoothstep`.
   - Check C++11 compatibility across all files (including `nullptr` / lambda syntax if `c++03` flags are used).

## Recommended Compatibility Shim (`js_compat.h`)

When backporting across `3.2`–`3.x`, introduce a tiny header `modules/javascript/js_compat.h` gated on `core/version.h` (`VERSION_MAJOR` / `VERSION_MINOR`):

```cpp
#include "core/version.h"

#if VERSION_MINOR >= 7
#define JS_EDITOR_GET_COLOR(m_key) EDITOR_GET_CACHED(Color, m_key)
#else
#define JS_EDITOR_GET_COLOR(m_key) EDITOR_GET(m_key)
#endif

#if VERSION_MINOR >= 6
#define JS_HAS_RES_LOAD_NO_SUBRESOURCE_CACHE 1
#endif

#if VERSION_MINOR >= 7
#define JS_VARIANT_DEEP_EQUAL(a, b, approx) ((a).deep_equal((b), 0, (approx)))
#elif VERSION_MINOR >= 5
#define JS_VARIANT_DEEP_EQUAL(a, b, approx) ((a).deep_equal((b), 0))
#endif
```

## Backport Git Workflow

```bash
cd godot-js-engine
git checkout 3.6
git cherry-pick <commit-sha-from-3.x>
# Apply Tier 1/2/3 shims if needed, then build and test:
scons platform=x11 target=release_debug tools=yes debug_symbols=no linker=gold -j4
./bin/godot.x11.opt.tools.64 --no-window --audio-driver Dummy --path modules/javascript/tests
```

Verify **`64 passed, 0 failed`** and exit code `0` on every target branch before pushing.
