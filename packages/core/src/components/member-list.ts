// Team members with roles: change a role from its menu (the badge flips to the new one), remove
// someone and undo it for a few seconds.
import { define } from '../define'

export interface Member { id: string; name: string; email: string; role: 'owner' | 'admin' | 'member' | 'viewer'; you?: boolean; /** A photo of the member. */ avatar?: string }
type Options = { members: Member[]; onRoleChange?: (e: { id: string; role: string }) => void; onRemove?: (e: { id: string }) => void }
const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()

export function createMemberList(options: Options) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['members'],
    local: { roles: {} as Record<string, string>, removed: [] as string[], pending: '' },
    view: (p, l) => {
      const members = (p.members ?? []).filter((m) => !l.removed.includes(m.id) || m.id === l.pending).map((m, i) => {
        const role = l.roles[m.id] ?? m.role
        return { ...m, i, role, initials: initials(m.name), hue: `${(m.name.length * 53) % 360}`, owner: role === 'owner', removing: m.id === l.pending, editable: role !== 'owner' && !m.you, roleLabel: role[0].toUpperCase() + role.slice(1) }
      })
      return { members, count: `${members.filter((m) => !m.removing).length} members`, undo: !!l.pending, undoName: (p.members ?? []).find((m) => m.id === l.pending)?.name ?? '' }
    },
    actions: (ctx) => ({
      cycle(id: string) {
        const m = (ctx.props().members ?? []).find((x) => x.id === id)
        if (!m) return
        const order = ['admin', 'member', 'viewer']
        const now = ctx.local().roles[id] ?? m.role
        const role = order[(order.indexOf(now) + 1) % order.length]
        ctx.update({ roles: { ...ctx.local().roles, [id]: role } })
        ctx.emit('roleChange', { id, role })
      },
      setRole(id: string, role: string) {
        ctx.update({ roles: { ...ctx.local().roles, [id]: role } })
        ctx.emit('roleChange', { id, role })
      },
      remove(id: string) {
        clearTimeout(timer)
        const prev = ctx.local().pending
        ctx.update({ removed: [...ctx.local().removed, id], pending: id })
        if (prev) ctx.emit('remove', { id: prev })
        timer = setTimeout(() => { ctx.update({ pending: '' }); ctx.emit('remove', { id }) }, 4000)
      },
      undo() {
        clearTimeout(timer)
        const id = ctx.local().pending
        ctx.update({ removed: ctx.local().removed.filter((x) => x !== id), pending: '' })
      },
    }),
    mount() {
      return () => clearTimeout(timer)
    },
  })
}
