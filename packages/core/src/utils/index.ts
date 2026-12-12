// Utilities: small reactive sources for input, layout, motion and browser state. Each is a
// `createX` that returns `{ initialState, get, subscribe }` (plus its own methods), the shape
// UI SDK's preferences use; the framework packages wrap them as `useX` (or `injectX` in Angular).
export { createSource, resolve, type Source, type SourceContext, type Target } from './source'
export * from './input'
export * from './layout'
export * from './motion'
export type { SpringOptions } from '../physics'
export * from './browser'
