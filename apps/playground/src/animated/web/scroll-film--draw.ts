// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineScrollFilm, type ScrollFilmElement } from '@registry/web/scroll-film'
import { lensFrames, lensCaptions, paintEvening, eveningCaptions } from '../items'

export function mount(root: HTMLElement) {
  defineScrollFilm()

  const el = document.createElement('us-scroll-film') as ScrollFilmElement
  const apply = () => {
    el.captions = eveningCaptions
    el.screens = 4
    el.label = 'The sun setting over a harbour town'
    el.draw = paintEvening
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-scroll scene-film"
  scene.tabIndex = 0
  scene.setAttribute('role', 'region')
  scene.setAttribute('aria-label', 'Scroll here')
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
