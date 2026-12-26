// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePersona, type PersonaElement } from '@registry/web/persona'
import { log } from '../../components/web/log'
import { nextPersona, personaPals } from '../items'

export function mount(root: HTMLElement) {
  definePersona()
  let who = 'Ava Lim'
  let act = ''
  let mode = 'idle'
  const el = document.createElement('us-persona') as PersonaElement
  const apply = () => {
    el.name = who
    el.size = 208
    el.variant = personaPals
    el.brand = '#5550dc'
    el.frame = 'scallop'
    el.finish = 'glossy'
  }
  apply()

  el.addEventListener('moveend', (event) => {
    const e = (event as CustomEvent).detail
    act = ''
    apply()
    log(root, `That was a ${e.move}`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Someone else"
  b0.addEventListener('click', () => {
    who = nextPersona(who)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-persona"
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
