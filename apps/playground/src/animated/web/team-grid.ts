// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTeamGrid, type TeamGridElement } from '@registry/web/team-grid'
import { teamMembers } from '../items'

export function mount(root: HTMLElement) {
  defineTeamGrid()

  const el = document.createElement('us-team-grid') as TeamGridElement
  const apply = () => {
    el.title = 'Meet the team'
    el.subtitle = 'A small team that sweats the details.'
    el.members = teamMembers
  }
  apply()


  root.append(el)
}
