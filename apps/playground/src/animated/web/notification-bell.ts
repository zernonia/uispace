// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNotificationBell, type NotificationBellElement } from '@registry/web/notification-bell'
import { log } from '../../components/web/log'
import { notices, pushNotice } from '../items'

export function mount(root: HTMLElement) {
  defineNotificationBell()
  let items = notices
  const el = document.createElement('us-notification-bell') as NotificationBellElement
  const apply = () => {
    el.items = items
  }
  apply()

  el.addEventListener('open', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.id}`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Something new"
  b0.addEventListener('click', () => {
    items = pushNotice(items)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-bar scene-bell"
  scene.innerHTML = "<b class=\"scene-brand\"><i></i>Northwind</b><nav class=\"scene-nav\"><span>Trips</span><span>Inbox</span><span>Saved</span></nav><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
