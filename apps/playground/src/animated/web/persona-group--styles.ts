// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePersonaGroup, type PersonaGroupElement } from '@registry/web/persona-group'
import { log } from '../../components/web/log'
import { roomPeople, nextSpeaker, personaStyles } from '../items'

export function mount(root: HTMLElement) {
  definePersonaGroup()
  let talking = 'ines'
  const el = document.createElement('us-persona-group') as PersonaGroupElement
  const apply = () => {
    el.people = personaStyles
    el.label = 'Styles'
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    talking = e.person.id
    apply()
    log(root, `${e.person.label}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-room"
  scene.innerHTML = "<span class=\"scene-who\"><b>Kenji, thirteen ways</b><small>Point at one</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
