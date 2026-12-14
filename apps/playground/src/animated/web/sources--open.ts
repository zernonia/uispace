// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSources, type SourcesElement } from '@registry/web/sources'
import { sourceLinks } from '../items'

export function mount(root: HTMLElement) {
  defineSources()

  const el = document.createElement('us-sources') as SourcesElement
  const apply = () => {
    el.items = sourceLinks
    el.open = true
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-answer"
  scene.innerHTML = "<p class=\"scene-text\"><b>UI SDK</b> gives every framework the same accessible parts; uispace adds a theme and motion on top, generated for six frameworks from one spec.</p><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
