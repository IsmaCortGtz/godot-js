# Platforms and Homebrew Porting Guide

How Godot 3.x integrates target platforms, what is required to port Godot 3.x to a new platform or homebrew console (e.g., Nintendo Switch / `libnx`, PS Vita / `VitaSDK`, Nintendo 3DS / `devkitARM`, Wii U / `wut`), and how to keep **QuickJS-ng** portable.

## How Existing Platforms Integrate

Every platform lives under `godot-js-engine/platform/<name>/` and is auto-discovered by `SConstruct`:

| File | Purpose |
|---|---|
| `detect.py` | `is_active()`, `get_name()`, `can_build()`, `get_opts()`, `get_flags()`, `configure(env)`. Detects toolchain/SDK paths, sets compiler flags, links platform libs, configures drivers (`GLES2`/`GLES3`, audio, threads). |
| `SCsub` | Compiles `platform/<name>/*.cpp` into `platform/libplatform.*.a` and builds the final executable binary in `bin/`. |
| `platform_config.h` | Platform-specific macros (e.g., `NO_THREADS`, `PTHREAD_NO_RENAME`, custom `alloca.h` include, `USE_DYNAMIC_OPEN`). |
| `godot_<name>.cpp` | Process entry point (`main()`): instantiates `OS_<name>`, runs `Main::setup()`, `Main::start()`, calls `os.run()`, then `Main::cleanup()`. |
| `os_<name>.h/.cpp` | Subclass of `OS` (usually `OS_Unix` on POSIX-like toolchains or directly `OS` on bare-metal/newlib SDKs). |
| `export/` | Optional editor export plugin (`EditorExportPlatform` subclass) compiled when `tools=yes` so Godot Editor can export packages/ROMs directly. |

### Reference Platforms in Tree
- **Minimal headless baseline:** `platform/server/` (`detect.py`, `SCsub`, `platform_config.h`, `godot_server.cpp`, `os_server.h/.cpp`). Start here when scaffolding a new target.
- **Full desktop reference:** `platform/x11/` adds `context_gl_x11.*`, `joypad_linux.*`, `key_mapping_x11.*`, `power_x11.*`, `crash_handler_x11.*`, `export/`.

## Blueprint: Adding a New Homebrew Platform

### 1. Create `platform/<homebrew>/detect.py` and `SCsub`
- Detect the SDK environment variable (e.g., `DEVKITPRO`, `VITASDK`, `DEVKITARM`) in `can_build()` and `configure(env)`.
- Set `CC`, `CXX`, `AR`, `RANLIB`, CPU arch flags (`-march=...`, `-mtune=...`, `-mfloat-abi=...`), sysroot, and linker scripts.
- Force `tools=no` (homebrew consoles do not run the Godot Editor).
- Disable heavy or unsupported modules in `get_flags()` or `configure(env)`:
  - `module_bullet_enabled=no`, `module_webm_enabled=no`, `module_theora_enabled=no`, `module_mono_enabled=no`, `module_webrtc_enabled=no`, `module_openssl_enabled=no` (unless mbedTLS/OpenSSL is ported).
  - Keep `module_javascript_enabled=yes` — QuickJS-ng is tiny (~4 C files) and has far less overhead than Mono/.NET.
- Define `env["builtin_*"] = True` for thirdparty codecs/fonts where system libs don't exist.

### 2. Implement Required `OS` Subsystems (`os_<homebrew>.cpp`)

| Subsystem | Minimum Requirement |
|---|---|
| **Main loop** | `run()` calls `Main::iteration()` until `force_quit` / console exit callback (e.g., `appletMainLoop()` on Switch). |
| **Clock / ticks** | `get_ticks_usec()`, `delay_usec()`, `get_unix_time()`, `get_system_time_secs()`. |
| **Graphics / GL** | Create an OpenGL ES 2.0/3.0 context (e.g., EGL + `deko3d`/`mesa` on Switch, `vitaGL` on PS Vita, `picaGL` on 3DS) and register `RasterizerGLES2` (`drivers/gles2/`) — **GLES2 is strongly recommended over GLES3 for homebrew**. Use `RasterizerDummy` first during initial bring-up. |
| **Input** | Instantiate `InputDefault`, poll console buttons/sticks/touch each frame, and dispatch `InputEventJoypadButton`, `InputEventJoypadMotion`, `InputEventScreenTouch`, `InputEventScreenDrag`. |
| **Audio** | Implement a subclass of `AudioDriver` pushing mixed 16-bit PCM buffers to the console audio API (or use `AudioDriverDummy` during bring-up). |
| **Filesystem** | Wire `FileAccess` / `DirAccess` (POSIX `FileAccessUnix`/`DirAccessUnix` if newlib provides `fopen`/`stat`/`opendir`, otherwise custom wrappers) and map `res://` (embedded PCK or `romfs:/`), `user://` (SD card / save mount). |
| **Networking (optional)** | `IP_Unix` + `NetSocketPosix` if BSD sockets exist; otherwise disable sockets or provide stubs. |
| **Threading** | If the SDK supports `pthread`, reuse `ThreadPosix`/`MutexPosix`. Otherwise compile with `threads=no` (`NO_THREADS`). |

### 3. Register Export Support (`platform/<homebrew>/export/`)
- Implement `EditorExportPlatform` subclass describing:
  - Binary extension (`.nro`, `.vpk`, `.3dsx`, `.rpx`)
  - Export preset options (icon, title ID, author, custom template paths)
  - `export_project()`: pack `.pck` via `save_pack()` (note: `EditorExportJS` automatically runs first to skip `*.d.ts` and pre-transpile `.ts`/`.mts`!) and bundle or embed it with the prebuilt console executable.

## QuickJS-ng Portability Checklist for Homebrew

`thirdparty/quickjs/` (`quickjs.c`, `dtoa.c`, `libregexp.c`, `libunicode.c`) is written in portable C and requires minimal adjustment on embedded/homebrew toolchains:

1. **Disable `_GNU_SOURCE` on strict newlib toolchains:**
   - In `modules/javascript/SCsub`, `_GNU_SOURCE` is currently passed unconditionally. Guard it behind `if platform not in ("<homebrew>",):` if newlib/VitaSDK headers conflict.
2. **Atomics & threads (`quickjs-c-atomics.h`):**
   - On single-threaded (`NO_THREADS`) or platforms without `<stdatomic.h>` / `-latomic`, check `QUICKJS_NG_BUILD` atomics definitions and disable pthread mutexes if needed.
3. **Memory & stack budgets (CRITICAL on consoles):**
   - Console threads often have small default stacks (e.g., 64–512 KiB) and tight RAM limits (3DS: ~64–128 MiB usable, Vita: ~256–512 MiB, Switch: ~3.2 GiB).
   - Call `JS_SetMemoryLimit(rt, bytes)` and `JS_SetMaxStackSize(rt, bytes)` in `QuickJSBinder::initialize()` tuned per platform so runaway JS recursion throws a `RangeError` instead of overflowing the native thread stack.
4. **File / `Date` / RNG stubs:**
   - Ensure `clock_gettime(CLOCK_MONOTONIC, ...)` and `gettimeofday()` exist or are stubbed in the toolchain's libnx/newlib glue.
5. **No JIT requirement:**
   - QuickJS-ng is a **pure bytecode interpreter** — it requires **zero executable memory (`mmap(PROT_EXEC)`)**, which is mandatory on consoles with strict W^X / code-signing rules (Switch, PS Vita, 3DS, iOS).
6. **Pre-transpiling TS:**
   - `EditorExportJS` already pre-transpiles `.ts`/`.mts` to JS at export time, so homebrew builds run zero TS parsing overhead at startup.
