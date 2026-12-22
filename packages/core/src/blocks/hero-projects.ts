// Hero for a portfolio: a list of projects beside one large photo. Pointing at a project, or
// moving to it with the arrow keys, wipes its photo in over the last one.
import { define } from '../define'

export interface ProjectItem { id: string; name: string; /** e.g. "140 homes, Bristol". */ text: string; year?: string; image: string; alt?: string }
type Options = {
  heading: string; subheading?: string; primary?: string; note?: string
  projects: ProjectItem[]; label?: string
  onAction?: (e: { action: 'primary' }) => void
  onView?: (e: { id: string }) => void
}

export function createHeroProjects(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'primary', 'note', 'projects', 'label'],
    defaults: { primary: 'Start a project', label: 'Projects' },
    // `order`: when each photo was last shown, so the newest is on top.
    local: { active: '', order: {} as Record<string, number>, turn: 0 },
    reveal: 0.15,
    view: (p, l) => {
      const list = p.projects ?? []
      const active = list.some((x) => x.id === l.active) ? l.active : list[0]?.id ?? ''
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', primary: p.primary ?? '', note: p.note ?? '', label: p.label ?? '',
        active,
        projects: list.map((x, i) => ({ id: x.id, name: x.name, text: x.text, year: x.year ?? '', image: x.image, alt: x.id === active ? x.alt ?? '' : '', on: x.id === active, hidden: x.id !== active, z: l.order[x.id] ?? (i === 0 ? 1 : 0) })),
      }
    },
    actions: (ctx) => ({
      show(id: string) {
        const now = ctx.local().active || ctx.props().projects?.[0]?.id
        if (!id || id === now) return
        const turn = ctx.local().turn + 1
        ctx.update({ active: id, turn, order: { ...ctx.local().order, [now ?? '']: turn, [id]: turn + 1 } })
        ctx.emit('view', { id })
      },
      act() { ctx.emit('action', { action: 'primary' }) },
    }),
    mount: (el, _ctx, actions) => {
      const over = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        const row = (e.target as Element).closest<HTMLElement>('[data-project]')
        if (row) actions.show(row.dataset.project ?? '')
      }
      el?.addEventListener('pointerover', over)
      return () => el?.removeEventListener('pointerover', over)
    },
  })
}
