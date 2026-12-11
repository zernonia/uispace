// Team skills: pick a person and the radar compares them with the team average.
import { define } from '../define'

export interface SkillPerson { id: string; name: string; role: string; avatar?: string; skills: Record<string, number> }
type Options = { heading?: string; subheading?: string; people: SkillPerson[]; skills: string[]; person?: string; onPick?: (e: { id: string }) => void }

export function createTeamSkills(options: Options) {
  let memo = { key: '', series: [] as { id: string; label: string }[], rows: [] as { label: string; values: Record<string, number> }[] }
  return define(options, {
    props: ['heading', 'subheading', 'people', 'skills', 'person'],
    local: { person: '' },
    reveal: 0.15,
    view: (p, l) => {
      const people = p.people ?? []
      const skills = p.skills ?? []
      const cur = people.find((x) => x.id === (l.person || p.person)) ?? people[0]
      const key = `${cur?.id}|${people.length}|${skills.join()}`
      if (memo.key !== key) {
        const avg = (s: string) => Math.round(people.reduce((a, x) => a + (x.skills[s] ?? 0), 0) / (people.length || 1))
        memo = { key, series: [{ id: 'person', label: cur?.name ?? '' }, { id: 'team', label: 'Team average' }], rows: skills.map((s) => ({ label: s, values: { person: cur?.skills[s] ?? 0, team: avg(s) } })) }
      }
      const best = skills.reduce((b, s) => ((cur?.skills[s] ?? 0) > (cur?.skills[b] ?? -1) ? s : b), skills[0] ?? '')
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        list: people.map((x) => ({ id: x.id, name: x.name, role: x.role, avatar: x.avatar ?? '', initials: x.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2), on: x.id === cur?.id })),
        series: memo.series, rows: memo.rows,
        name: cur?.name ?? '', role: cur?.role ?? '',
        best: best ? `Strongest at ${best.toLowerCase()} (${cur?.skills[best] ?? 0})` : '',
      }
    },
    actions: (ctx) => ({
      pick(id: string) { if (id !== ctx.local().person) { ctx.update({ person: id }); ctx.emit('pick', { id }) } },
    }),
  })
}
