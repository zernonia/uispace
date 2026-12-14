// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAvatarStack, type AvatarStackElement } from '@registry/web/avatar-stack'
import { people } from '../items'

export function mount(root: HTMLElement) {
  defineAvatarStack()

  const el = document.createElement('us-avatar-stack') as AvatarStackElement
  const apply = () => {
    el.items = people
    el.max = 3
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-meeting"
  scene.innerHTML = "<span class=\"scene-who\"><b>Design review</b><small>Today, 14:00 · Room 3</small></span><i data-demo-here></i><p class=\"scene-hint\">6 going · 2 maybe</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
