# @uistate/css

Zero-build CSS-native state management using CSS custom properties and data attributes.

## What is this?

A state management library that uses **CSS custom properties** (`--var`) and **`data-*` attributes** as the state transport layer. No bundler, no framework — just drop a `<script>` tag and go.

State is inspectable in DevTools (Elements → Computed → CSS variables), and CSS selectors can react to state changes (`[data-theme="dark"]`).

## Install

```bash
npm install @uistate/css
```

## Usage

```html
<script type="module">
  import { createCssState } from '@uistate/css';

  const ui = createCssState({ theme: 'light', count: 0 });

  // State lives in CSS variables and data attributes
  ui.setState('theme', 'dark');
  // → document.documentElement has --theme: dark and data-theme="dark"

  // Observe changes
  ui.observe('theme', (value) => {
    console.log('Theme changed to:', value);
  });
</script>

<!-- Declarative observers -->
<span data-observe="count">0</span>

<!-- Declarative actions -->
<button data-state-action="theme" data-state-value="dark">Dark Mode</button>
```

## Modules

### `createCssState(initialState)`
Core CSS state management. Sets/gets state via CSS custom properties, supports observers, declarative DOM binding via `data-observe` and `data-state-action` attributes.

### `createSerializer(config)`
Configurable serialization between JavaScript values and CSS-compatible strings. Supports `'escape'`, `'json'`, and `'hybrid'` modes.

### `createTemplateManager(stateManager)`
Component mounting via `<template>` elements, event delegation via `data-action` attributes, and CSS-variable-based templating.

## Ideal for

- **WordPress** — reactive PHP templates without a build step
- **Jekyll / Hugo / 11ty** — interactivity for static sites
- **Shopify Liquid / Twig / Blade** — server-rendered templates with client-side state
- **Web Components** — CSS custom properties pierce shadow DOM
- **Progressive enhancement** — layer interactivity onto existing HTML

## License

MIT
