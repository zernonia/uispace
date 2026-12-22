// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroProjects, type HeroProjectsElement } from '@registry/web/hero-projects'
import { log } from '../../components/web/log'
import { timberProjects } from '../items'

export function mount(root: HTMLElement) {
  defineHeroProjects()

  const el = document.createElement('us-hero-projects') as HeroProjectsElement
  const apply = () => {
    el.heading = 'Buildings that start with the ground'
    el.primary = 'Start a project'
    el.note = 'The first site walk is on us.'
    el.projects = timberProjects
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Start a project')
  })
  el.addEventListener('view', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Viewing ${e.id}`)
  })
  root.append(el)
}
