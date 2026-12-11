// Features under a limelight nav: pick one and its card swaps in, its line revealed word by word.
import { define } from '../define'
import type { LimelightItem } from '../components/limelight-nav'
export type { LimelightItem }

export interface LimelightFeature extends LimelightItem { title: string; text: string; image?: string; points?: string[] }
type Options = { heading?: string; subheading?: string; features: LimelightFeature[]; value?: string; onChange?: (e: { id: string }) => void }

export function createFeaturesLimelight(options: Options) {
  let memo = { key: null as unknown, items: [] as LimelightItem[] }
  return define(options, {
    props: ['heading', 'subheading', 'features', 'value'],
    local: { value: '' },
    reveal: 0.15,
    view: (p, l) => {
      const fs = p.features ?? []
      if (memo.key !== fs) memo = { key: fs, items: fs.map(({ id, label, icon }) => ({ id, label, icon })) }
      const cur = fs.find((x) => x.id === (l.value || p.value)) ?? fs[0]
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', items: memo.items, value: cur?.id ?? '', title: cur?.title ?? '', text: cur?.text ?? '', image: cur?.image ?? '', points: (cur?.points ?? []).map((t, i) => ({ id: `${cur?.id}-${i}`, t })) }
    },
    actions: (ctx) => ({
      pick(id: string) { if (id !== ctx.local().value) { ctx.update({ value: id }); ctx.emit('change', { id }) } },
    }),
  })
}
