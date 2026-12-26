// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOrbit, type OrbitElement } from '@registry/web/orbit'
import { log } from '../../components/web/log'
import { orbitTeam, orbitTools } from '../items'

export function mount(root: HTMLElement) {
  defineOrbit()

  const el = document.createElement('us-orbit') as OrbitElement
  el.innerHTML = "<span class=\"orbit-hub\"><b>6</b><small>apps linked</small></span>"
  const apply = () => {
    el.items = orbitTools
    el.label = 'Works with'
    el.rings = 1
    el.seconds = 18
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Say hello to ${e.item.label}`)
  })
  root.append(el)
}
