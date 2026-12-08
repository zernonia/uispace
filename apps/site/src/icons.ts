// Icons as SVG strings, so pages can be pre-rendered: Lucide (MIT) for the interface, and
// simplified marks for the six frameworks.
import {
  LayoutGrid, Download, Tag, PanelsTopLeft, Box, Sparkles, Wind, Shapes, Sun, Moon, Monitor, Eye, Code, Clock, ArrowDownAZ, FileCode, Braces, Copy, Check,
  Maximize2, ArrowUpRight, SlidersHorizontal, Zap, Layers, Info, Search, Menu, Lock, SquareTerminal, Palette, Blocks, Workflow, Command, Gem, BookOpen,
} from 'lucide'

type IconNode = [string, Record<string, string | number>][]

const LUCIDE = {
  browse: LayoutGrid, install: Download, pricing: Tag, ui: PanelsTopLeft, three: Box, webgl: Sparkles, animated: Wind, primitive: Shapes, sun: Sun, moon: Moon,
  monitor: Monitor, eye: Eye, code: Code, clock: Clock, az: ArrowDownAZ, file: FileCode, braces: Braces, copy: Copy, check: Check, expand: Maximize2,
  arrow: ArrowUpRight, props: SlidersHorizontal, events: Zap, slots: Layers, info: Info, search: Search, menu: Menu, lock: Lock, terminal: SquareTerminal,
  palette: Palette, blocks: Blocks, flow: Workflow, command: Command, gem: Gem, docs: BookOpen, sparkles: Sparkles,
} satisfies Record<string, IconNode>

export type IconName = keyof typeof LUCIDE

const attrs = (a: Record<string, string | number>) => Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')

export const icon = (name: IconName, cls = '') =>
  `<svg class="i${cls ? ` ${cls}` : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(LUCIDE[name] as IconNode).map(([t, a]) => `<${t} ${attrs(a)}/>`).join('')}</svg>`

// Framework marks, drawn in currentColor (the framework's colour where used).
const FW_MARKS: Record<string, string> = {
  react: `<svg viewBox="0 0 24 24" class="fw-mark" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>`,
  vue: `<svg viewBox="0 0 24 24" class="fw-mark" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h4.2L12 14l5.8-10H22L12 21z"/><path d="M6.2 4h3.6L12 7.8 14.2 4h3.6"/></svg>`,
  svelte: `<svg viewBox="0 0 24 24" class="fw-mark" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.2 3.6a4 4 0 0 1 3.2 6.2 3.9 3.9 0 0 1-1.6 4.6l-4.6 2.9a4 4 0 0 1-5.4-1.1 3.9 3.9 0 0 1-.4-3.7 3.9 3.9 0 0 1 1.6-4.6l4.6-2.9a4 4 0 0 1 2.6-1.4z" transform="translate(-0.4 1.2)"/><path d="M14.4 7.6 9.6 10.4a1.4 1.4 0 0 0 1.4 2.4l2-1.2a1.4 1.4 0 0 1 1.4 2.4l-4.8 2.8"/></svg>`,
  solid: `<svg viewBox="0 0 24 24" class="fw-mark" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.4 11.8 5a3.6 3.6 0 0 1 4 1l3.6 4.2-8.8 3.4a3.6 3.6 0 0 1-4-1z"/><path d="M4.6 14.6l2 2.4a3.6 3.6 0 0 0 4 1l8.8-3.4-1.2-1.4"/></svg>`,
  angular: `<svg viewBox="0 0 24 24" class="fw-mark" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 3.2 5.6l1.4 11.6L12 21.5l7.4-4.3 1.4-11.6z"/><path d="M8.2 16.4 12 7.2l3.8 9.2M9.6 13.2h4.8"/></svg>`,
  web: `<svg viewBox="0 0 24 24" class="fw-mark" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="7" height="7" x="14" y="3" rx="1.2"/><path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3"/></svg>`,
}

export const fwMark = (id: string) => FW_MARKS[id] ?? ''
