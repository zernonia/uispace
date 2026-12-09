// A colour palette: swatches that widen under the pointer to show their name and value, copied
// with a click.
import { define } from '../define'

export interface Swatch { name: string; value: string }
type Options = { colors: Swatch[]; heading?: string; onCopy?: (e: { value: string }) => void }

export function createColorPalette(options: Options) {
  let t: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['colors', 'heading'],
    defaults: { heading: '' },
    local: { copied: '' },
    view: (p, l) => ({
      heading: p.heading ?? '',
      swatches: (p.colors ?? []).map((c, i) => ({ ...c, id: `${i}`, i, copied: l.copied === c.value, label: `Copy ${c.name}, ${c.value}`, note: l.copied === c.value ? 'Copied' : c.value })),
    }),
    actions: (ctx) => ({
      async copy(value: string) {
        try { await navigator.clipboard?.writeText(value) } catch {}
        ctx.update({ copied: value })
        ctx.emit('copy', { value })
        clearTimeout(t)
        t = setTimeout(() => ctx.update({ copied: '' }), 1400)
      },
    }),
    mount() {
      return () => clearTimeout(t)
    },
  })
}
