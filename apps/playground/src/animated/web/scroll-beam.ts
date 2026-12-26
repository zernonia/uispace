// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineScrollBeam, type ScrollBeamElement } from '@registry/web/scroll-beam'
import { log } from '../../components/web/log'
import { beamStops } from '../items'

export function mount(root: HTMLElement) {
  defineScrollBeam()

  const el = document.createElement('us-scroll-beam') as ScrollBeamElement
  const apply = () => {
    el.stops = beamStops
    el.label = 'From grape to glass'
  }
  apply()

  el.addEventListener('reach', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Reached stop ${e.index + 1}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-scroll"
  scene.tabIndex = 0
  scene.setAttribute('role', 'region')
  scene.setAttribute('aria-label', 'Scroll here')
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
