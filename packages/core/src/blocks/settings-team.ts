// Team settings: invite people (they join the list straight away), change roles and remove
// people, with the seats used counted above.
import { define } from '../define'
import type { Member } from '../components/member-list'
export type { Member }

type Role = 'admin' | 'member' | 'viewer'
type Options = { heading?: string; subheading?: string; members: Member[]; seats?: number; domain?: string; onInvite?: (e: { emails: string[]; role: Role }) => void; onRemove?: (e: { id: string }) => void }

export function createSettingsTeam(options: Options) {
  let n = 0
  return define(options, {
    props: ['heading', 'subheading', 'members', 'seats', 'domain'],
    defaults: { seats: 10 },
    local: { members: null as Member[] | null },
    reveal: 0.15,
    view: (p, l) => {
      const members = l.members ?? p.members ?? []
      const seats = p.seats ?? 10
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        members,
        domain: p.domain,
        avatars: members.map((m) => ({ id: m.id, name: m.name, src: m.avatar })),
        seatsText: `${members.length} of ${seats} seats used`,
        used: `${Math.min(100, (members.length / seats) * 100)}%`,
        full: members.length >= seats,
      }
    },
    actions: (ctx) => {
      const all = () => ctx.local().members ?? ctx.props().members ?? []
      return {
        invite(emails: string[], role: Role) {
          const have = new Set(all().map((m) => m.email))
          const room = Math.max(0, (ctx.props().seats ?? 10) - all().length)
          const fresh = emails.filter((e) => !have.has(e)).slice(0, room).map((email) => ({ id: `invited-${++n}`, name: email.split('@')[0].replace(/[._-]+/g, ' '), email, role }))
          if (fresh.length) ctx.update({ members: [...all(), ...fresh] })
          ctx.emit('invite', { emails, role })
        },
        remove(id: string) {
          ctx.update({ members: all().filter((m) => m.id !== id) })
          ctx.emit('remove', { id })
        },
        role(id: string, role: string) {
          ctx.update({ members: all().map((m) => (m.id === id ? { ...m, role: role as Member['role'] } : m)) })
        },
      }
    },
  })
}
