// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSettingsTeam, type SettingsTeamElement } from '@registry/web/settings-team'
import { log } from '../../components/web/log'
import { members } from '../items'

export function mount(root: HTMLElement) {
  defineSettingsTeam()

  const el = document.createElement('us-settings-team') as SettingsTeamElement
  const apply = () => {
    el.heading = 'Team'
    el.subheading = 'Invite people and choose what they can do.'
    el.members = members
    el.seats = 6
    el.domain = 'tally.studio'
  }
  apply()

  el.addEventListener('invite', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Invited ${e.emails.length}`)
  })
  el.addEventListener('remove', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Removed ${e.id}`)
  })
  root.append(el)
}
