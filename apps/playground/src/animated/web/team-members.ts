// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTeamMembers, type TeamMembersElement } from '@registry/web/team-members'
import { teamPeople } from '../items'

export function mount(root: HTMLElement) {
  defineTeamMembers()

  const el = document.createElement('us-team-members') as TeamMembersElement
  const apply = () => {
    el.heading = 'The people behind the motion'
    el.subheading = 'Tap a card to meet them.'
    el.people = teamPeople
  }
  apply()


  root.append(el)
}
