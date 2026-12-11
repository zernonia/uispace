// Team: people as cards that turn over on hover or focus to show a line about them.
import { createView } from '../components/view'

export interface Member { id: string; name: string; role: string; bio: string; initials?: string; color?: string; /** A portrait. */ avatar?: string }

export function createTeamGrid(options: { title: string; subtitle?: string; members: Member[] }) {
  const members = (list: Member[]) => (list ?? []).map((m, index) => ({ ...m, initials: m.initials ?? m.name.split(/\s+/).map((p) => p[0]).join('').slice(0, 2), color: m.color ?? `oklch(0.5 0.15 ${(index * 67) % 360})`, index }))
  const view = createView<{ title: string; subtitle?: string; members: ReturnType<typeof members> }>({ title: options.title ?? '', subtitle: options.subtitle ?? '', members: members(options.members) })
  return { ...view, setMembers: (v: Member[]) => view.setMembers(members(v)) }
}
