// Hero for people who find things out: a table of scattered notes that sorts itself into findings.
// It sorts once by itself when it scrolls into view; the button scatters and sorts it again.
import { define } from '../define'

export interface FieldNote { id: string; text: string; /** The finding it belongs to. */ group: string; /** Who said it. */ who?: string }
export interface Finding { id: string; title: string }
type Options = {
  heading: string; subheading?: string; primary?: string; secondary?: string
  notes: FieldNote[]; findings: Finding[]
  /** The button while the notes are scattered, and once they are sorted. */
  sort?: string; scatter?: string
  onAction?: (e: { action: 'primary' | 'secondary' }) => void
}
const still = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
// The same scatter every time: no jump between the server's page and the browser's.
const noise = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v) }

export function createHeroNotes(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'primary', 'secondary', 'notes', 'findings', 'sort', 'scatter'],
    defaults: { primary: 'Start a project', sort: 'Make sense of it', scatter: 'Scatter them again' },
    local: { sorted: false },
    reveal: 0.15,
    view: (p, l) => {
      const notes = p.notes ?? []
      const groups = p.findings ?? []
      const cols = Math.max(1, groups.length)
      const rows = Math.max(1, ...groups.map((g) => notes.filter((n) => n.group === g.id).length))
      const seen: Record<string, number> = {}
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', primary: p.primary ?? '', secondary: p.secondary ?? '',
        sorted: l.sorted, cols, rows, button: (l.sorted ? p.scatter : p.sort) ?? '',
        findings: groups.map((g, i) => ({ id: g.id, title: g.title, i })),
        notes: notes.map((n, i) => {
          const g = Math.max(0, groups.findIndex((x) => x.id === n.group))
          const row = (seen[n.group] = (seen[n.group] ?? -1) + 1)
          // Positions are per cent of the table; the theme turns them into a translate.
          const col = i % cols
          const line = Math.floor(i / cols)
          const x = l.sorted ? (g * 100) / cols : ((col + noise(i, 1) * 0.42 - 0.12) * 100) / cols
          const y = l.sorted ? 16 + (row * 84) / rows : 4 + ((line + noise(i, 2) * 0.5) * 84) / rows
          return { id: n.id, text: n.text, who: n.who ?? '', g, i, x: x.toFixed(2), y: y.toFixed(2), turn: l.sorted ? '0deg' : `${(noise(i, 3) * 16 - 8).toFixed(1)}deg` }
        }),
      }
    },
    actions: (ctx) => ({
      toggle() { ctx.update({ sorted: !ctx.local().sorted }) },
      act(action: 'primary' | 'secondary') { ctx.emit('action', { action }) },
    }),
    mount: (el, ctx) => {
      const table = el?.querySelector('[data-slot="hero-notes-table"]')
      if (!table || typeof IntersectionObserver === 'undefined') return
      let timer: ReturnType<typeof setTimeout> | undefined
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        timer = setTimeout(() => ctx.update({ sorted: true }), still() ? 0 : 1300)
      }, { threshold: 0.35 })
      io.observe(table)
      return () => { io.disconnect(); clearTimeout(timer) }
    },
  })
}
