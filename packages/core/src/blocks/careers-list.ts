// Open roles: team chips and a search box filter the list as you type, the count follows, and
// each row's arrow slides on hover.
import { define } from '../define'

export interface Job { id: string; title: string; team: string; location: string; type?: string; isNew?: boolean }
type Options = { heading: string; subheading?: string; jobs: Job[]; onApply?: (e: { id: string }) => void }

export function createCareersList(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'jobs'],
    defaults: { subheading: '' },
    local: { team: '', query: '' },
    reveal: 0.15,
    view: (p, l) => {
      const all = p.jobs ?? []
      const q = l.query.trim().toLowerCase()
      const jobs = all.filter((j) => (!l.team || j.team === l.team) && (!q || `${j.title} ${j.team} ${j.location}`.toLowerCase().includes(q)))
      const teams = [...new Set(all.map((j) => j.team))]
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        teamPick: l.team || '',
        teams: [{ id: '', label: 'All teams', n: all.length, on: !l.team }, ...teams.map((t) => ({ id: t, label: t, n: all.filter((j) => j.team === t).length, on: l.team === t }))],
        jobs: jobs.map((j, i) => ({ ...j, i, type: j.type ?? 'Full-time', isNew: !!j.isNew })),
        count: `${jobs.length} open role${jobs.length === 1 ? '' : 's'}`, empty: !jobs.length,
      }
    },
    actions: (ctx) => ({
      team(id: string) {
        ctx.update({ team: id })
      },
      apply(id: string) {
        ctx.emit('apply', { id })
      },
    }),
    mount(el, ctx) {
      const input = el?.querySelector<HTMLInputElement>('input[type="search"]')
      const on = () => ctx.update({ query: input?.value ?? '' })
      input?.addEventListener('input', on)
      return () => input?.removeEventListener('input', on)
    },
  })
}
