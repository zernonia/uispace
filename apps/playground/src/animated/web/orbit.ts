// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOrbit, type OrbitElement } from '@registry/web/orbit'
import { log } from '../../components/web/log'
import { orbitTeam } from '../items'

export function mount(root: HTMLElement) {
  defineOrbit()

  const el = document.createElement('us-orbit') as OrbitElement
  el.innerHTML = "<span class=\"orbit-hub\"><b>9</b><small>online now</small></span>"
  const apply = () => {
    el.items = orbitTeam
    el.label = 'The team'
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Say hello to ${e.item.label}`)
  })
  root.append(el)
}
