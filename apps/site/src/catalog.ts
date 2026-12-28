// Types and labels for the catalogue (built at build time by catalog.mjs).
export type Kind = 'ui' | 'block' | 'template' | 'chart' | 'map' | 'animated' | 'three' | 'webgl' | 'primitive'

export interface Entry {
  slug: string
  name: string
  title: string
  description: string
  kind: Kind
  /** Blocks only: Hero, Pricing… */
  category?: string
  /** Templates only: the blocks on the page, top to bottom. */
  blocks?: string[]
  /** Blocks only: height at 1280px (pnpm shots), so the stage is reserved before the block mounts. */
  h?: number
  /** Blocks only: height at a phone's 390px (pnpm shots), reserved where a phone shows the block at its own width. */
  hm?: number
  /** Components: the card picture's size in CSS px (public/shots/<slug>-<scheme>.webp at 2x). */
  pic?: [number, number]
  /** How many keyboard bindings its docs list. */
  keys?: number
  /** The anatomy drawing's size (public/anatomy/<slug>.svg), when it has one. */
  anat?: [number, number]
  /** Scenes (open or Pro) a template's sections sit on. */
  scenes?: string[]
  pro: boolean
  /** Also comes as parts: a Root and parts you arrange (a uispace primitive). */
  parts?: boolean
  added: string
  props: { name: string; type: string; optional: boolean }[]
  events: { name: string; type: string }[]
  slots: { name: string; arg: string | null }[]
}

const ALL_KINDS: { id: Kind; label: string; latest: string; blurb: string }[] = [
  { id: 'primitive', label: 'Primitives', latest: 'Primitives', blurb: 'Accessible building blocks from UI SDK, themed soft and tactile.' },
  { id: 'ui', label: 'UI Components', latest: 'Latest UI Components', blurb: 'Everyday components (alerts, cards, tables, menus) with motion built in.' },
  { id: 'template', label: 'Templates', latest: 'Page templates', blurb: 'Whole pages put together from blocks: copy one page file and its content, in any framework.' },
  { id: 'chart', label: 'Charts', latest: 'Latest Charts', blurb: 'Charts that grow in, morph to new data and answer the pointer and the keyboard: area, column, radar, pie, gauge, heatmap and more.' },
  { id: 'map', label: 'Maps', latest: 'Latest Maps', blurb: 'Maps that answer the pointer: choropleths, flows and a spinning globe drawn from TopoJSON, and real street maps (MapLibre) with markers, routes and clusters.' },
  { id: 'block', label: 'Blocks', latest: 'Latest Blocks', blurb: 'Whole page sections (heroes, pricing, FAQs, footers) that adapt to the space they get.' },
  { id: 'three', label: 'Three.js', latest: 'Latest Three.js Shaders', blurb: 'Interactive Three.js scenes and shaders that answer the pointer.' },
  { id: 'webgl', label: 'WebGL', latest: 'Latest WebGL', blurb: 'Hand-written WebGL backgrounds, globes and particle effects.' },
  { id: 'animated', label: 'Motion', latest: 'Latest Motion', blurb: 'Springs, gestures and physics: decks, docks, sheets and more.' },
]

// Every category has open entries: the Three.js and WebGL ones from @uispace/scenes.
export const KINDS = ALL_KINDS

export const FRAMEWORK_LABELS: Record<string, string> = { react: 'React', vue: 'Vue', svelte: 'Svelte', solid: 'Solid', angular: 'Angular', web: 'Web' }

export const kindOf = (id: Kind) => ALL_KINDS.find((k) => k.id === id)!

export interface AnatomyNode { slot?: string; tag?: string; user?: string; arg?: boolean; repeat?: boolean; cond?: boolean; count?: number; children: AnatomyNode[] }

/** A component page's docs (apps/site/docs.mjs builds them; loaded per page). */
export interface Doc {
  name: string
  /** Templates: the page file's sample copy. */
  content?: string
  live: boolean
  intro: string[]
  install: Record<string, string[]>
  anatomy: { tree: AnatomyNode[]; code: Record<string, string>; sdk?: boolean }
  usage: Record<string, string>
  /** Components that also come as parts: each part, and usage composing them, per framework. */
  parts?: { list: { name: string; tag: string; desc: string; content?: boolean }[]; usage: Record<string, string> } | null
  a11y: string[]
  keys: [string, string][]
  demos: { id: string; name: string; text: string }[]
  faq: [string, string][]
  props: { name: string; type: string; required: boolean; default: string; desc: string }[]
  events: { name: string; type: string; desc: string }[]
  slots: { name: string; receives: string; desc: string }[]
  dataAttrs: { attr: string; part: string; values: string[] }[]
  cssVars: { name: string; part: string; default: string; type: string; setBy: 'component' | 'you'; desc: string }[]
  controller?: { create: string; from: string; setters: string[]; actions: { name: string; sig: string; text: string }[]; state: { name: string; type: string; text: string }[] }
  functions: { name: string; sig: string; text: string; code: string; pictures: { src: string; alt: string; label: string }[] }[]
  pairs: string[]
  related: string[]
  based: string
  markdown: string
}

/** A card picture's file, in the 640px copy where it has one (scripts/shots.mjs makes one of every
 *  picture wider than 800px). */
export const pictureWidth = (e: Entry) => (e.kind === 'block' || e.kind === 'template' ? 1280 : (e.pic?.[0] ?? 0) * 2)
export const smallPicture = (e: Entry, scheme: string) => `/shots/${pictureWidth(e) > 800 ? '640/' : ''}${e.slug}-${scheme}.webp`

/** The frameworks with a page of their own, by its address. */
export const FW_PAGES = ['react', 'vue', 'svelte', 'solid', 'angular', 'web-components'] as const
export type FwPage = (typeof FW_PAGES)[number]

// Every component has an address in each framework: /vue/kanban/ beside /c/kanban/, which speaks for
// all six. The Worker makes them from the /c/ page (fw-pages.ts); the browser follows the same names.
/** The framework an address segment stands for (web-components is `web`). */
export const fwOf = (page: string | undefined) => (FW_PAGES.includes(page as FwPage) ? (page === 'web-components' ? 'web' : page) : undefined) as string | undefined
export const fwSegment = (fw: string) => (fw === 'web' ? 'web-components' : fw)
/** /vue/kanban/ and /c/kanban/ are the same component: its address without a framework. */
export const plainPath = (path: string) => path.replace(new RegExp(`^/(?:${FW_PAGES.join('|')})/([a-z0-9-]+)/?$`), '/c/$1/')
/** The address in one framework, of a component (/c/kanban/, /react/kanban/) or of a framework's own
 *  page; any other address is left as it is. */
export function pathIn(path: string, fw: string) {
  const c = /^\/c\/([a-z0-9-]+)\/?$/.exec(plainPath(path))
  if (c) return `/${fwSegment(fw)}/${c[1]}/`
  return fwOf(path.split('/')[1]) && !path.split('/')[2] ? `/${fwSegment(fw)}/` : path
}
