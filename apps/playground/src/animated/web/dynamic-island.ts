// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDynamicIsland, type DynamicIslandElement } from '@registry/web/dynamic-island'
import { log } from '../../components/web/log'
import { islandCall, islandTimer, islandSong } from '../items'

export function mount(root: HTMLElement) {
  defineDynamicIsland()
  let now = islandSong
  const el = document.createElement('us-dynamic-island') as DynamicIslandElement
  const apply = () => {
    el.activity = now
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    now = null
    apply()
    log(root, `${e.activity}: ${e.id}`)
  })
  el.addEventListener('expandedchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.expanded ? "Opened" : "Folded"}`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Call"
  b0.addEventListener('click', () => {
    now = islandCall
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Timer"
  b1.addEventListener('click', () => {
    now = islandTimer
    apply()
  })
  row.append(b1)
  const b2 = document.createElement('button')
  b2.type = 'button'
  b2.textContent = "Song"
  b2.addEventListener('click', () => {
    now = islandSong
    apply()
  })
  row.append(b2)
  const b3 = document.createElement('button')
  b3.type = 'button'
  b3.textContent = "Clear"
  b3.addEventListener('click', () => {
    now = null
    apply()
  })
  row.append(b3)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-island"
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
