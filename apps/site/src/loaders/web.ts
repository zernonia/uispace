// Every web example's loader (uispace's own demos, then the UI SDK primitives' examples).
// Fetched when a visitor first mounts something in this framework: see fw.ts.
export const animated = import.meta.glob('../../../playground/src/animated/web/*.ts') as Record<string, () => Promise<Record<string, unknown>>>
export const modules = import.meta.glob(['../../../playground/src/components/web/*.ts', '!../../../playground/src/components/web/log.ts']) as Record<string, () => Promise<Record<string, unknown>>>
