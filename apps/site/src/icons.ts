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
  react: `<svg viewBox="-12 -12 24 24" class="fw-mark" aria-hidden="true"><circle r="2.1" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width="1.3"><ellipse rx="10.5" ry="4.2"/><ellipse rx="10.5" ry="4.2" transform="rotate(60)"/><ellipse rx="10.5" ry="4.2" transform="rotate(120)"/></g></svg>`,
  vue: `<svg viewBox="0 0 261.76 226.69" class="fw-mark" aria-hidden="true"><path d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z" fill="currentColor"/><path d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z" fill="currentColor" opacity=".45"/></svg>`,
  svelte: `<svg viewBox="0 0 24 24" class="fw-mark" aria-hidden="true"><path d="M17.2 4.1c-1.6-2.3-4.8-2.9-7.1-1.5L6.2 5.1C5.1 5.8 4.4 6.9 4.2 8.1c-.2 1 0 2.1.5 3-.4.6-.6 1.2-.7 1.9-.2 1.3.1 2.6.9 3.6 1.6 2.3 4.8 2.9 7.1 1.5l3.9-2.5c1.1-.7 1.8-1.8 2-3 .2-1 0-2.1-.5-3 .4-.6.6-1.2.7-1.9.2-1.3-.1-2.6-.9-3.6z" fill="currentColor"/><path d="M10.4 18.4c-1.3.3-2.6-.2-3.3-1.2-.5-.6-.7-1.4-.5-2.2l.1-.4.1-.3.3.2c.6.4 1.3.8 2.1 1l.2.1v.2c0 .3.1.5.2.7.3.4.8.6 1.3.5.1 0 .2-.1.3-.1l3.9-2.5c.2-.1.3-.3.4-.6 0-.3 0-.5-.2-.7-.3-.4-.8-.6-1.3-.5-.1 0-.2.1-.3.1l-1.5 1c-.2.2-.5.3-.8.3-1.3.3-2.6-.2-3.3-1.2-.5-.6-.7-1.4-.5-2.2.1-.7.6-1.4 1.2-1.8L13 5.2c.2-.2.5-.3.8-.3 1.3-.3 2.6.2 3.3 1.2.5.6.7 1.4.5 2.2l-.1.4-.1.3-.3-.2c-.6-.4-1.3-.8-2.1-1l-.2-.1v-.2c0-.3-.1-.5-.2-.7-.3-.4-.8-.6-1.3-.5-.1 0-.2.1-.3.1L9.1 9.2c-.2.1-.3.3-.4.6 0 .3 0 .5.2.7.3.4.8.6 1.3.5.1 0 .2-.1.3-.1l1.5-1c.2-.2.5-.3.8-.3 1.3-.3 2.6.2 3.3 1.2.5.6.7 1.4.5 2.2-.1.7-.6 1.4-1.2 1.8l-3.9 2.5c-.2.2-.5.3-.8.3z" fill="var(--panel, #fff)"/></svg>`,
  solid: `<svg viewBox="0 0 24 24" class="fw-mark" aria-hidden="true"><path d="M3.2 8.6 12.4 5c1.6-.6 3.5-.2 4.6 1.1l3.8 4.3-9.2 3.6c-1.6.6-3.5.2-4.6-1.1z" fill="currentColor"/><path d="M3.2 15 12.4 11.4c1.6-.6 3.5-.2 4.6 1.1l3.8 4.3-9.2 3.6c-1.6.6-3.5.2-4.6-1.1z" fill="currentColor" opacity=".5"/></svg>`,
  angular: `<svg viewBox="0 0 24 24" class="fw-mark" aria-hidden="true"><path d="M12 1.8 2.6 5.2 4 17.6 12 22.2l8-4.6 1.4-12.4z" fill="currentColor"/><path d="M12 4.3 6.2 17.3h2.2l1.2-2.9h4.9l1.2 2.9h2.1zm-1.7 8.3L12 8.5l1.7 4.1z" fill="var(--panel, #fff)"/></svg>`,
  web: icon('blocks' as IconName, 'fw-mark').replace('class="i fw-mark"', 'class="fw-mark"'),
}

export const fwMark = (id: string) => FW_MARKS[id] ?? ''
