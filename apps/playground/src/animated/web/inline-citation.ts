// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineInlineCitation, type InlineCitationElement } from '@registry/web/inline-citation'
import { log } from '../../components/web/log'
import { citedText, citedSources } from '../items'

export function mount(root: HTMLElement) {
  defineInlineCitation()

  const el = document.createElement('us-inline-citation') as InlineCitationElement
  const apply = () => {
    el.text = citedText
    el.sources = citedSources
  }
  apply()

  el.addEventListener('open', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opening source ${e.index + 1}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chatlog"
  scene.innerHTML = "<p class=\"scene-ask\">Why do cats purr?</p><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
