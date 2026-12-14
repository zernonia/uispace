// The source text of every example and component file, for the Code tabs: one loader per file
// and framework. Thousands of entries, so app.ts fetches this module the first time code is shown.
export const usage = {
  ...import.meta.glob('../../playground/src/animated/*/*.{tsx,vue,svelte,ts}', { query: '?raw', import: 'default' }),
  ...import.meta.glob('../../playground/src/components/{react,vue,svelte,solid,angular,web}/*.{tsx,vue,svelte,ts}', { query: '?raw', import: 'default' }),
} as Record<string, () => Promise<string>>
// Open components only: Pro sources are not published on the site.
export const sources = import.meta.glob('../../../registry/generated/*/*.{tsx,vue,svelte,ts}', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>

export const templatePages = import.meta.glob('../../../registry/generated-templates/*/*.{tsx,vue,svelte,ts}', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>
