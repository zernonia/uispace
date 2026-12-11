// Testimonials in two rows drifting in opposite directions; hovering a row slows it to a stop
// so a quote can be read.
import { store } from '../store'

export interface Testimonial { id: string; quote: string; name: string; role: string; /** A portrait. */ avatar?: string }

export function createTestimonialsMarquee(options: { title: string; items: Testimonial[] }) {
  // Each row is the list twice (the copy is hidden from assistive tech) for a seamless loop.
  const rows = (items: Testimonial[]) => {
    const list = items ?? []
    const half = Math.ceil(list.length / 2)
    const row = (part: Testimonial[], id: string) => ({ id, cards: [...part.map((t) => ({ ...t, key: t.id, copy: false, initials: initials(t.name) })), ...part.map((t) => ({ ...t, key: `${t.id}-copy`, copy: true, initials: initials(t.name) }))] })
    return [row(list.slice(0, half), 'a'), row(list.slice(half).length ? list.slice(half) : list, 'b')]
  }
  const initials = (n: string) => n.split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase()
  const s = store({ title: options.title ?? '', rows: rows(options.items) })
  return {
    ...s,
    mount(_el?: HTMLElement) {},
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setItems: (v: Testimonial[]) => s.set({ rows: rows(v) }),
    destroy() {},
  }
}
