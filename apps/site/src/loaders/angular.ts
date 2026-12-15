// Every angular example's loader (uispace's own demos, then the UI SDK primitives' examples).
// Fetched when a visitor first mounts something in this framework: see fw.ts.
export const animated = import.meta.glob('../../../playground/src/animated/angular/*.ts') as Record<string, () => Promise<Record<string, unknown>>>
export const modules = import.meta.glob(['../../../playground/src/components/angular/*.ts', '!../../../playground/src/components/angular/log.ts']) as Record<string, () => Promise<Record<string, unknown>>>
