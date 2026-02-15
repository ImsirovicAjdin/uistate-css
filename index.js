/**
 * @uistate/css: State-driven CSS
 *
 * Runtime reactive styling powered by eventState paths.
 * Includes: style engine, design system tokens, typed CSS validation,
 * relational constraints, plus legacy CSS custom property state management.
 */

// v2: State-driven CSS
export { createStyleEngine } from './styleEngine.js';
export { createDesignSystem } from './designSystem.js';
export { createTypedCSS } from './typedCSS.js';
export { createRelationalCSS } from './relationalCSS.js';

// v1: CSS custom property state management (legacy)
export { createCssState } from './cssState.js';
export { default as stateSerializer, createSerializer, escapeCssValue, unescapeCssValue } from './stateSerializer.js';
export { createTemplateManager, TemplateManager } from './templateManager.js';
