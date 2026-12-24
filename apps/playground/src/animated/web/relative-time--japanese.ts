// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRelativeTime, type RelativeTimeElement } from '@registry/web/relative-time'
import { hoursAgo } from '../items'

export function mount(root: HTMLElement) {
  defineRelativeTime()
  let date = Date.now() - 4000
  const el = document.createElement('us-relative-time') as RelativeTimeElement
  const apply = () => {
    el.date = date
    el.locale = 'ja'
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Now"
  b0.addEventListener('click', () => {
    date = Date.now()
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "3 h ago"
  b1.addEventListener('click', () => {
    date = hoursAgo(3)
    apply()
  })
  row.append(b1)
  const b2 = document.createElement('button')
  b2.type = 'button'
  b2.textContent = "Last week"
  b2.addEventListener('click', () => {
    date = hoursAgo(170)
    apply()
  })
  row.append(b2)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-comment"
  scene.innerHTML = "<span class=\"scene-avatar\" data-who=\"ava\"></span><b>Ava Lim</b><i data-demo-here></i><p class=\"scene-text\">Looks great on mobile too. Shipping it after lunch.</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
