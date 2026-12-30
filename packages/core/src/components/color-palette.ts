// A colour palette: swatches that widen under the pointer to show their name and value, copied
// with a click.
import { copyText } from '../copy'
import { define } from '../define'

export interface Swatch { name: string; value: string }
type Options = { colors: Swatch[]; heading?: string; onCopy?: (e: { value: string }) => void }

export function createColorPalette(options: Options) {
  let t: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['colors', 'heading'],
    defaults: { heading: '' },
    local: { copied: '', failed: '' },
    view: (p, l) => ({
      heading: p.heading ?? '',
      swatches: (p.colors ?? []).map((c, i) => ({ ...c, id: `${i}`, i, copied: l.copied === c.value, label: `Copy ${c.name}, ${c.value}`, note: l.copied === c.value ? 'Copied' : l.failed === c.value ? 'Copy failed' : c.value })),
    }),
    actions: (ctx) => ({
      async copy(value: string) {
        const ok = await copyText(value)
        ctx.update({ copied: ok ? value : '', failed: ok ? '' : value })
        if (ok) ctx.emit('copy', { value })
        clearTimeout(t)
        t = setTimeout(() => ctx.update({ copied: '', failed: '' }), 1400)
      },
    }),
    mount() {
      return () => clearTimeout(t)
    },
  })
}
