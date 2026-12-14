// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineProjectTeam, type ProjectTeamElement } from '@registry/web/project-team'
import { projects, tooltipPeople } from '../items'

export function mount(root: HTMLElement) {
  defineProjectTeam()

  const el = document.createElement('us-project-team') as ProjectTeamElement
  const apply = () => {
    el.heading = 'Made by people'
    el.subheading = 'Hover the work, hover the faces.'
    el.projects = projects
    el.people = tooltipPeople
    el.note = 'A small studio. We design, build and ship the motion ourselves.'
  }
  apply()


  root.append(el)
}
