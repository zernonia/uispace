// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRipple, type RippleElement } from '@registry/web/ripple'

export function mount(root: HTMLElement) {
  defineRipple()

  const el = document.createElement('us-ripple') as RippleElement
  el.innerHTML = "<button type=\"button\" data-slot=\"button\" data-variant=\"destructive\">Press and hold</button>"
  const apply = () => {
    // no props
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-deploy"
  scene.innerHTML = "<span class=\"scene-who\"><b>Hold to confirm</b><small>Deletes 14 archived projects</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
