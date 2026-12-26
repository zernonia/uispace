// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePersonaGroup, type PersonaGroupElement } from '@registry/web/persona-group'
import { log } from '../../components/web/log'
import { roomPeople, nextSpeaker } from '../items'

export function mount(root: HTMLElement) {
  definePersonaGroup()
  let talking = 'ines'
  const el = document.createElement('us-persona-group') as PersonaGroupElement
  const apply = () => {
    el.people = roomPeople
    el.speaking = talking
    el.label = 'On the call'
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    talking = e.person.id
    apply()
    log(root, `${e.person.name} has the floor`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Next speaker"
  b0.addEventListener('click', () => {
    talking = nextSpeaker(talking)
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Quiet"
  b1.addEventListener('click', () => {
    talking = ''
    apply()
  })
  row.append(b1)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-room"
  scene.innerHTML = "<span class=\"scene-who\"><b>Friday demo</b><small>8 people · 24:10</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
