---
layout: home

hero:
  name: GodotJS
  text: JavaScript & TypeScript for Godot 3.x
  tagline: Zero-npm, native JS & TS scripting powered by QuickJS-ng — built as a 100% replacement for GDScript.
  image:
    src: /logo.svg
    alt: GodotJS Logo
  actions:
    - theme: brand
      text: Get Started
      link: /getting-started/installation-and-building
    - theme: alt
      text: API Reference
      link: /api/
    - theme: alt
      text: View on GitHub
      link: https://github.com/IsmaCortGtz/godot-js

features:
  - icon: ⚡
    title: Zero npm, Zero Bundler
    details: Run ES2020+ JavaScript (.js, .mjs, .jsc) and TypeScript (.ts, .mts) directly inside Godot with no package.json, node_modules, or external build step.
  - icon: 🧩
    title: 100% Godot 3.x API Coverage
    details: Dynamically binds every ClassDB class, all 27 Variant types, all 26 Engine singletons, GlobalConstants, and all ~88 GDScript global built-in functions.
  - icon: 🔷
    title: Built-in C++ TypeScript Transpiler
    details: TSTranspiler preserves 1:1 line numbers for stack traces, supports Godot decorators (@export, @onready, @signal, @tool, @rpc), and pre-transpiles on export.
  - icon: 💻
    title: Rich Editor & IDE Tooling
    details: Dedicated JSScript/TSScript icons, syntax highlighting, context-aware autocomplete, live call hints, and one-click godot.d.ts / tsconfig.json / jsconfig.json generation.
  - icon: 🔄
    title: Native ES Modules & Async Signals
    details: Import from "godot", res://, or relative paths. Await any Godot signal with to_signal() or obj.once(), plus setTimeout, setInterval, and queueMicrotask.
  - icon: 📦
    title: Portable & Export-Ready
    details: Powered by QuickJS-ng (pure bytecode interpreter — zero JIT required). Compiles lean Linux debug and release export templates ready for PCK distribution.
---
