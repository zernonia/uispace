// A colour studio: pick and shade a colour on the blossom, add it to the palette, copy any
// swatch from there.
import { define } from '../define'
import type { Swatch } from '../components/color-palette'
export type { Swatch }

type Options = { heading?: string; subheading?: string; colors?: Swatch[]; max?: number; onAdd?: (e: { value: string }) => void }

export function createColorStudio(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'colors', 'max'],
    defaults: { colors: [], max: 8 },
    local: { swatches: null as Swatch[] | null, hex: '#df6aa6', n: 0 },
    reveal: 0.15,
    view: (p, l) => {
      const swatches = l.swatches ?? p.colors ?? []
      const has = swatches.some((s) => s.value.toLowerCase() === l.hex.toLowerCase())
      const full = swatches.length >= (p.max ?? 8)
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', swatches, hex: l.hex, canAdd: !has && !full, addLabel: has ? 'In the palette' : full ? 'Palette full' : `Add ${l.hex.toUpperCase()}`, count: `${swatches.length} of ${p.max ?? 8}`, paletteHeading: `Your palette · ${swatches.length} of ${p.max ?? 8}` }
    },
    actions: (ctx) => ({
      pick(hex: string) { if (hex !== ctx.local().hex) ctx.update({ hex }) },
      add() {
        const l = ctx.local()
        const swatches = l.swatches ?? ctx.props().colors ?? []
        if (swatches.some((s) => s.value.toLowerCase() === l.hex.toLowerCase()) || swatches.length >= (ctx.props().max ?? 8)) return
        const n = l.n + 1
        ctx.update({ swatches: [...swatches, { name: `Colour ${swatches.length + 1}`, value: l.hex }], n })
        ctx.emit('add', { value: l.hex })
      },
    }),
  })
}
