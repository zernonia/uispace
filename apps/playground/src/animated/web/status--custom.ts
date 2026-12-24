// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStatus, type StatusElement } from '@registry/web/status'
import { cycle, statuses } from '../items'

export function mount(root: HTMLElement) {
  defineStatus()
  let status = 'degraded'
  const el = document.createElement('us-status') as StatusElement
  const apply = () => {
    el.status = status
    el.label = 'Slow API responses'
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-people"
  scene.innerHTML = "<span class=\"scene-icon scene-icon-api\">⚡</span><span class=\"scene-who\"><b>API gateway</b><small>eu-west · 99.98% this month</small></span><i data-demo-here></i><span class=\"scene-icon scene-icon-hook\">🪝</span><span class=\"scene-who\"><b>Webhooks</b><small>us-east · 100% this month</small></span><span class=\"scene-pill\">Online</span>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
