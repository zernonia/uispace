// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTeamSkills, type TeamSkillsElement } from '@registry/web/team-skills'
import { log } from '../../components/web/log'
import { skillPeople, skillNames } from '../items'

export function mount(root: HTMLElement) {
  defineTeamSkills()

  const el = document.createElement('us-team-skills') as TeamSkillsElement
  const apply = () => {
    el.heading = 'What the team is good at'
    el.subheading = 'Pick someone to compare them with the average.'
    el.people = skillPeople
    el.skills = skillNames
  }
  apply()

  el.addEventListener('pick', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Picked ${e.id}`)
  })
  root.append(el)
}
