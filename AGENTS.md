# AGENTS.md

## Project Overview

**GodotJS** brings zero-npm **JavaScript** (`.js`, `.mjs`, `.jsc`) and **TypeScript** (`.ts`, `.mts`) scripting to **Godot 3.x (`3.7.dev`)** via **QuickJS-ng (v0.18.0)** as a full GDScript replacement — in both the editor and exported builds.

- `godot-js-engine/` — Git submodule (`IsmaCortGtz/godot-js-engine`, branch `3.x`). Custom code lives strictly inside `modules/javascript/` and `thirdparty/quickjs/`; avoid editing Godot core files.
- `basic-demo/` — Standalone playable 2D demo (`Star Collector`), 100% JS + TS, zero GDScript.
- `agent_docs/` — Authoritative technical documentation for AI agents.
- `docs/` — VitePress documentation site for humans.

## Documentation Policy (Critical)

- **Do NOT read `docs/` as a source of truth or technical context.** Read `agent_docs/` and the actual source code in `godot-js-engine/modules/javascript/` instead.
- **DO keep `docs/` up to date.** Whenever you change user-facing APIs, decorators, globals, build instructions, tooling, or demos, update the matching page(s) in `docs/` and verify with `npm --prefix docs run docs:build`.
- All documentation (`AGENTS.md`, `agent_docs/`, `docs/`, `README.md`) must be written in **English**.

## Commands

### Build (Linux x86_64 — always use low-RAM flags)

```bash
# Editor -> godot-js-engine/bin/godot.x11.opt.tools.64
cd godot-js-engine && scons platform=x11 target=release_debug tools=yes debug_symbols=no linker=gold -j4

# Debug export template -> godot-js-engine/bin/godot.x11.opt.debug.64
cd godot-js-engine && scons platform=x11 target=release_debug tools=no debug_symbols=no linker=gold -j4

# Release export template -> godot-js-engine/bin/godot.x11.opt.64
cd godot-js-engine && scons platform=x11 target=release tools=no debug_symbols=no linker=gold -j4
```

### Verify

```bash
# Automated JS/TS suite (expect: "=== Suite Finished: 64 passed, 0 failed ===", exit 0)
./godot-js-engine/bin/godot.x11.opt.tools.64 --no-window --audio-driver Dummy --path godot-js-engine/modules/javascript/tests

# Demo smoke test
xvfb-run -a timeout 4s ./godot-js-engine/bin/godot.x11.opt.tools.64 --audio-driver Dummy --path basic-demo

# Human docs site build (checks VitePress config & dead links)
npm --prefix docs run docs:build
```

### Git Workflow

1. Commit engine/module changes inside `godot-js-engine/` on branch `3.x` first and push to `origin` (`IsmaCortGtz/godot-js-engine`).
2. Then commit root changes (`docs/`, `agent_docs/`, `basic-demo/`, updated `godot-js-engine` pointer) on `main` and push to `origin` (`IsmaCortGtz/godot-js`).
3. Do not push changes to `3.0`–`3.6` unless explicitly asked; follow `agent_docs/backporting-3x-branches.md` when backporting.

## Technical Reference (`agent_docs/`)

Load only the document relevant to your current task:

| Task | Read |
|---|---|
| Understand Godot 3.x layers, boot flow, `Object`/`Variant`/`ClassDB`, or SCons | [agent_docs/engine-architecture.md](agent_docs/engine-architecture.md) |
| Port Godot 3.x or QuickJS-ng to a new platform / homebrew console | [agent_docs/platforms-and-homebrew.md](agent_docs/platforms-and-homebrew.md) |
| Add a new scripting language module to Godot 3.x | [agent_docs/integrating-scripting-languages.md](agent_docs/integrating-scripting-languages.md) |
| Modify or debug `modules/javascript/` or `thirdparty/quickjs/` | [agent_docs/js-ts-module-maintenance.md](agent_docs/js-ts-module-maintenance.md) |
| Backport changes from `3.x` to `3.6`, `3.5`, `3.4`, `3.3`, `3.2`, `3.1`, or `3.0` | [agent_docs/backporting-3x-branches.md](agent_docs/backporting-3x-branches.md) |
