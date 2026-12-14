// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCareersList, type CareersListElement } from '@registry/web/careers-list'
import { log } from '../../components/web/log'
import { jobs } from '../items'

export function mount(root: HTMLElement) {
  defineCareersList()

  const el = document.createElement('us-careers-list') as CareersListElement
  const apply = () => {
    el.heading = 'Build the motion layer of the web'
    el.subheading = 'We are a small, remote-first team. Every role ships to production in the first week.'
    el.jobs = jobs
  }
  apply()

  el.addEventListener('apply', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Apply: ${e.id}`)
  })
  root.append(el)
}
