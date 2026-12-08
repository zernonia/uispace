// Types and labels for the catalogue (built at build time by catalog.mjs).
export type Kind = 'ui' | 'animated' | 'three' | 'webgl' | 'primitive'

export interface Entry {
  slug: string
  name: string
  title: string
  description: string
  kind: Kind
  pro: boolean
  added: string
  props: { name: string; type: string; optional: boolean }[]
  events: { name: string; type: string }[]
  slots: { name: string; arg: string | null }[]
}

export const KINDS: { id: Kind; label: string; latest: string; blurb: string }[] = [
  { id: 'ui', label: 'UI Components', latest: 'Latest UI Components', blurb: 'Everyday components (alerts, cards, tables, menus) with motion built in.' },
  { id: 'three', label: 'Three.js', latest: 'Latest Three.js Shaders', blurb: 'Interactive Three.js scenes and shaders that answer the pointer.' },
  { id: 'webgl', label: 'WebGL', latest: 'Latest WebGL', blurb: 'Hand-written WebGL backgrounds, globes and particle effects.' },
  { id: 'animated', label: 'Motion', latest: 'Latest Motion', blurb: 'Springs, gestures and physics: decks, docks, sheets and more.' },
  { id: 'primitive', label: 'Primitives', latest: 'Primitives', blurb: 'Accessible building blocks from UI SDK, themed soft and tactile.' },
]

export const FRAMEWORK_LABELS: Record<string, string> = { react: 'React', vue: 'Vue', svelte: 'Svelte', solid: 'Solid', angular: 'Angular', web: 'Web' }

export const kindOf = (id: Kind) => KINDS.find((k) => k.id === id)!
