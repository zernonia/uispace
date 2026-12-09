// An onboarding checklist: a ring fills as steps are done, the open step shows its detail and
// action, and finishing everything swaps the list for a well-done note.
import { define } from '../define'

export interface OnboardingTask { id: string; title: string; text?: string; action?: string; done?: boolean }
type Options = { tasks: OnboardingTask[]; heading?: string; onComplete?: (e: { id: string }) => void }

export function createOnboardingChecklist(options: Options) {
  return define(options, {
    props: ['tasks', 'heading'],
    defaults: { heading: 'Get started' },
    local: { done: null as string[] | null, open: '' },
    view: (p, l) => {
      const tasks = p.tasks ?? []
      const done = l.done ?? tasks.filter((t) => t.done).map((t) => t.id)
      const first = tasks.find((t) => !done.includes(t.id))?.id ?? ''
      const open = l.open || first
      const n = tasks.filter((t) => done.includes(t.id)).length
      return {
        heading: p.heading ?? '', count: `${n} of ${tasks.length}`, pct: `${tasks.length ? (n / tasks.length) * 100 : 0}`,
        finished: tasks.length > 0 && n === tasks.length,
        tasks: tasks.map((t, i) => ({ ...t, i, text: t.text ?? '', action: t.action ?? 'Mark done', done: done.includes(t.id), open: open === t.id && !done.includes(t.id) })),
      }
    },
    actions: (ctx) => ({
      choose(id: string) {
        ctx.update({ open: id })
      },
      complete(id: string) {
        const tasks = ctx.props().tasks ?? []
        const done = ctx.local().done ?? tasks.filter((t) => t.done).map((t) => t.id)
        ctx.update({ done: [...done, id], open: '' })
        ctx.emit('complete', { id })
      },
      reset() {
        ctx.update({ done: [], open: '' })
      },
    }),
  })
}
