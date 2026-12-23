import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'GodotJS',
  description: 'JavaScript and TypeScript scripting for Godot 3.x powered by QuickJS-ng',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    search: {
      provider: 'local'
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Getting Started', link: '/getting-started/installation-and-building' },
      { text: 'Guides', link: '/guides/gdscript-to-js' },
      { text: 'API Reference', link: '/api/' },
      { text: 'Engine Repo', link: 'https://github.com/IsmaCortGtz/godot-js-engine' }
    ],
    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Installation & Building', link: '/getting-started/installation-and-building' },
          { text: 'Quickstart: JavaScript', link: '/getting-started/quickstart-javascript' },
          { text: 'Quickstart: TypeScript', link: '/getting-started/quickstart-typescript' }
        ]
      },
      {
        text: 'Core Guides',
        items: [
          { text: 'GDScript to JS / TS', link: '/guides/gdscript-to-js' },
          { text: 'Editor, Autocomplete & Tooling', link: '/guides/editor-and-tooling' },
          { text: 'Modules, Autoloads & Interop', link: '/guides/modules-and-interoperability' },
          { text: 'Async Signals, Timers & Memory', link: '/guides/async-signals-and-timers' }
        ]
      },
      {
        text: 'API Reference',
        items: [
          { text: 'Overview', link: '/api/' },
          { text: 'Variant Types (All 27)', link: '/api/variant-types' },
          { text: 'Built-in Functions', link: '/api/builtin-functions' },
          { text: 'Engine Singletons (All 26)', link: '/api/engine-singletons' },
          { text: 'Core & Scene Classes', link: '/api/core-and-scene-classes' },
          { text: 'Global Constants & Enums', link: '/api/global-constants' },
          { text: 'JS/TS Runtime & Decorators', link: '/api/js-runtime-and-decorators' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/IsmaCortGtz/godot-js' }
    ],
    editLink: {
      pattern: 'https://github.com/IsmaCortGtz/godot-js/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },
    footer: {
      message: 'Released under the MIT License (same as Godot Engine).',
      copyright: 'Copyright © 2026-present GodotJS Contributors'
    }
  }
})
