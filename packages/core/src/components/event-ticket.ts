// An event ticket: a perforated stub you tear off (it swings away), a scannable pattern from the
// ticket code, and a gentle tilt under the pointer.
import { define } from '../define'

type Options = { event: string; date: string; venue: string; seat?: string; holder?: string; code: string; hue?: number; onTear?: (e: { code: string }) => void }

/** A deterministic grid from the code, like a QR at a glance. */
function pattern(code: string, n = 9) {
  let h = 2166136261
  for (const c of code) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const cells: { id: string; on: boolean }[] = []
  for (let i = 0; i < n * n; i++) {
    h = Math.imul(h ^ (h >>> 13), 2246822507)
    const corner = (x: number, y: number) => x < 3 && y < 3
    const x = i % n, y = Math.floor(i / n)
    cells.push({ id: `${i}`, on: corner(x, y) || corner(n - 1 - x, y) || corner(x, n - 1 - y) ? !(x % (n - 1) === 1 && y % (n - 1) === 1) && !((x === 1 || x === n - 2) && (y === 1 || y === n - 2)) : (h >>> 0) % 3 === 0 })
  }
  return cells
}

export function createEventTicket(options: Options) {
  return define(options, {
    props: ['event', 'date', 'venue', 'seat', 'holder', 'code', 'hue'],
    defaults: { seat: '', holder: '', hue: 280 },
    local: { torn: false },
    view: (p, l) => ({
      event: p.event ?? '', date: p.date ?? '', venue: p.venue ?? '', seat: p.seat ?? '', holder: p.holder ?? '', code: p.code ?? '',
      hue: `${p.hue ?? 280}`, torn: l.torn, cells: pattern(p.code ?? ''), action: l.torn ? 'Put it back' : 'Tear the stub',
    }),
    actions: (ctx) => ({
      tear() {
        const torn = !ctx.local().torn
        ctx.update({ torn })
        if (torn) ctx.emit('tear', { code: ctx.props().code })
      },
    }),
    mount(el) {
      const card = el?.querySelector<HTMLElement>('[data-slot=event-ticket-card]')
      if (!card || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--tx', `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`)
        card.style.setProperty('--ty', `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`)
      }
      const leave = () => { card.style.setProperty('--tx', '0deg'); card.style.setProperty('--ty', '0deg') }
      card.addEventListener('pointermove', move)
      card.addEventListener('pointerleave', leave)
      return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave) }
    },
  })
}
