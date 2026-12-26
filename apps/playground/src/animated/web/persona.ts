// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePersona, type PersonaElement } from '@registry/web/persona'
import { log } from '../../components/web/log'
import { nextPersona } from '../items'

export function mount(root: HTMLElement) {
  definePersona()
  let who = 'Kenji Mori'
  let act = ''
  let mode = 'idle'
  const el = document.createElement('us-persona') as PersonaElement
  const apply = () => {
    el.name = who
    el.size = 208
    el.move = act
    el.status = mode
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
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Hop"
  b1.addEventListener('click', () => {
    act = 'hop'
    apply()
  })
  row.append(b1)
  const b2 = document.createElement('button')
  b2.type = 'button'
  b2.textContent = "Flip"
  b2.addEventListener('click', () => {
    act = 'flip'
    apply()
  })
  row.append(b2)
  const b3 = document.createElement('button')
  b3.type = 'button'
  b3.textContent = "Burst"
  b3.addEventListener('click', () => {
    act = 'burst'
    apply()
  })
  row.append(b3)
  const b4 = document.createElement('button')
  b4.type = 'button'
  b4.textContent = "Heart"
  b4.addEventListener('click', () => {
    act = 'heart'
    apply()
  })
  row.append(b4)
  const b5 = document.createElement('button')
  b5.type = 'button'
  b5.textContent = "Melt"
  b5.addEventListener('click', () => {
    act = 'melt'
    apply()
  })
  row.append(b5)
  const b6 = document.createElement('button')
  b6.type = 'button'
  b6.textContent = "Think"
  b6.addEventListener('click', () => {
    mode = mode === 'thinking' ? 'idle' : 'thinking'
    apply()
  })
  row.append(b6)
  const b7 = document.createElement('button')
  b7.type = 'button'
  b7.textContent = "Sleep"
  b7.addEventListener('click', () => {
    mode = mode === 'asleep' ? 'idle' : 'asleep'
    apply()
  })
  row.append(b7)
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
