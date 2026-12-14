// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineInviteForm, type InviteFormElement } from '@registry/web/invite-form'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineInviteForm()

  const el = document.createElement('us-invite-form') as InviteFormElement
  const apply = () => {
    el.domain = 'tally.studio'
    el.roles = ['member', 'viewer']
  }
  apply()

  el.addEventListener('invite', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Invited ${e.emails.length} as ${e.role}`)
  })
  root.append(el)
}
