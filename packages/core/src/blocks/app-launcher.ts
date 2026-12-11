// A desktop: apps in a dock open their window, and a radial menu holds quick actions.
import { define } from '../define'
import type { DockItem } from '../components/dock'
import type { RadialItem } from '../components/radial-menu'
export type { DockItem, RadialItem }

type Options = { heading?: string; subheading?: string; apps: DockItem[]; actions: RadialItem[]; onOpen?: (e: { id: string }) => void }

export function createAppLauncher(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'apps', 'actions'],
    local: { open: '', last: '', n: 0 },
    reveal: 0.15,
    view: (p, l) => {
      const app = (p.apps ?? []).find((a) => a.id === l.open)
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', apps: p.apps ?? [], actions: p.actions ?? [], open: !!app, title: app?.label ?? '', icon: app?.icon ?? '', color: app?.color ?? 'var(--ui-primary)', n: l.n, last: l.last }
    },
    actions: (ctx) => ({
      open(id: string) { ctx.update({ open: id, n: ctx.local().n + 1 }); ctx.emit('open', { id }) },
      close() { ctx.update({ open: '' }) },
      action(label: string) { ctx.update({ last: `${label} — done` }) },
    }),
  })
}
