/**
 * @uistate/css - Zero-build CSS-native state management
 *
 * Uses CSS custom properties and data attributes as the state transport layer.
 * Works in any HTML page — no bundler, no framework required.
 */

// Primary: CSS State
export { createCssState } from './cssState.js';

// Serialization: CSS ↔ JS value transformation
export { default as stateSerializer, createSerializer, escapeCssValue, unescapeCssValue } from './stateSerializer.js';

// Templating: Component mounting and event delegation
export { createTemplateManager, TemplateManager } from './templateManager.js';
