// Invite teammates: type addresses and they become chips (bad ones turn red and shake), pick a
// role, send, and the invites slide into the pending list.
import { define } from '../define'

type Role = 'admin' | 'member' | 'viewer'
type Options = { roles?: Role[]; domain?: string; onInvite?: (e: { emails: string[]; role: Role }) => void }
const valid = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

export function createInviteForm(options: Options) {
  return define(options, {
    props: ['roles', 'domain'],
    defaults: { roles: ['member', 'admin', 'viewer'] as Role[] },
    local: { chips: [] as string[], role: 'member' as Role, sent: [] as { email: string; role: Role }[] },
    view: (p, l) => ({
      chips: l.chips.map((c, i) => ({ id: c, email: c, i, bad: !valid(c) })),
      roles: (p.roles ?? ['member', 'admin', 'viewer']).map((r) => ({ id: r, label: r[0].toUpperCase() + r.slice(1), on: r === l.role })),
      canSend: l.chips.length > 0 && l.chips.every(valid),
      bad: l.chips.some((c) => !valid(c)),
      sendLabel: l.chips.length > 1 ? `Send ${l.chips.length} invites` : 'Send invite',
      sent: l.sent.map((s, i) => ({ id: s.email, i, email: s.email, role: s.role })),
      anySent: l.sent.length > 0,
      placeholder: p.domain ? `name@${p.domain}` : 'name@company.com',
    }),
    actions: (ctx) => ({
      add(text: string) {
        const parts = text.split(/[\s,;]+/).map((x) => x.trim()).filter(Boolean)
        if (parts.length) ctx.update({ chips: [...new Set([...ctx.local().chips, ...parts])] })
      },
      remove(email: string) {
        ctx.update({ chips: ctx.local().chips.filter((c) => c !== email) })
      },
      removeLast() {
        ctx.update({ chips: ctx.local().chips.slice(0, -1) })
      },
      setRoleTo(role: Role) {
        ctx.update({ role })
      },
      send() {
        const { chips, role, sent } = ctx.local()
        if (!chips.length || !chips.every(valid)) return
        ctx.update({ sent: [...chips.map((email) => ({ email, role })), ...sent], chips: [] })
        ctx.emit('invite', { emails: chips, role })
      },
    }),
    mount(el, _ctx, actions) {
      const input = el?.querySelector<HTMLInputElement>('[data-slot=invite-form-input]')
      if (!input) return
      const key = (e: KeyboardEvent) => {
        if (['Enter', ',', ' ', 'Tab'].includes(e.key) && input.value.trim()) { e.preventDefault(); actions.add(input.value); input.value = '' }
        else if (e.key === 'Enter') { e.preventDefault(); actions.send() }
        else if (e.key === 'Backspace' && !input.value) actions.removeLast()
      }
      const paste = (e: ClipboardEvent) => { const t = e.clipboardData?.getData('text'); if (t && /[\s,;]/.test(t)) { e.preventDefault(); actions.add(t) } }
      const blur = () => { if (input.value.trim()) { actions.add(input.value); input.value = '' } }
      input.addEventListener('keydown', key)
      input.addEventListener('paste', paste)
      input.addEventListener('blur', blur)
      return () => { input.removeEventListener('keydown', key); input.removeEventListener('paste', paste); input.removeEventListener('blur', blur) }
    },
  })
}
