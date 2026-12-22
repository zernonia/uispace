// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePhotoCropper, type PhotoCropperElement } from '@registry/web/photo-cropper'
import { log } from '../../components/web/log'
import { cropAspects } from '../items'

export function mount(root: HTMLElement) {
  definePhotoCropper()

  const el = document.createElement('us-photo-cropper') as PhotoCropperElement
  const apply = () => {
    el.image = 'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1200&q=75'
    el.alt = 'Mount Fuji behind the Chureito pagoda'
    el.aspect = 4 / 3
    el.aspects = cropAspects
  }
  apply()

  el.addEventListener('cropchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Crop ${e.pixels.width} × ${e.pixels.height} at ${e.pixels.x}, ${e.pixels.y}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-board"
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
