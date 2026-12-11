// Onboarding: a ring of how far setup has got and what comes next, beside the checklist.
import { define } from '../define'
import type { OnboardingTask } from '../components/onboarding-checklist'
export type { OnboardingTask }

type Options = { heading?: string; subheading?: string; tasks: OnboardingTask[]; listHeading?: string; onComplete?: (e: { id: string; done: number; total: number }) => void }

export function createOnboardingSetup(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'tasks', 'listHeading'],
    defaults: { listHeading: 'Get set up' },
    local: { done: [] as string[] },
    reveal: 0.15,
    view: (p, l) => {
      const tasks = p.tasks ?? []
      const isDone = (t: OnboardingTask) => t.done || l.done.includes(t.id)
      const done = tasks.filter(isDone).length
      const next = tasks.find((t) => !isDone(t))
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        tasks,
        listHeading: p.listHeading ?? '',
        done,
        total: Math.max(1, tasks.length),
        percent: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
        progressText: `${done} of ${tasks.length} done`,
        nextText: next ? `Next: ${next.title}` : 'All set — nice work.',
        complete: !next,
      }
    },
    actions: (ctx) => ({
      complete(id: string) {
        const l = ctx.local()
        if (l.done.includes(id)) return
        const done = [...l.done, id]
        ctx.update({ done })
        const tasks = ctx.props().tasks ?? []
        ctx.emit('complete', { id, done: tasks.filter((t) => t.done || done.includes(t.id)).length, total: tasks.length })
      },
    }),
  })
}
