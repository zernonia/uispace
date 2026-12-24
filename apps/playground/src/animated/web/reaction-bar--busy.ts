// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineReactionBar, type ReactionBarElement } from '@registry/web/reaction-bar'
import { log } from '../../components/web/log'
import { reactions, reactionsBusy } from '../items'

export function mount(root: HTMLElement) {
  defineReactionBar()

  const el = document.createElement('us-reaction-bar') as ReactionBarElement
  const apply = () => {
    el.reactions = reactionsBusy
  }
  apply()

  el.addEventListener('react', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.on ? "Added" : "Removed"} ${e.emoji}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-post"
  scene.innerHTML = "<span class=\"scene-avatar\" data-who=\"maya\"></span><span class=\"scene-who\"><b>Maya Chen</b><small>Shipped the new onboarding flow. Week-one retention is up 9%.</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
