// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePhotoSphere, type PhotoSphereElement } from '@registry/web/photo-sphere'
import { log } from '../../components/web/log'
import { worldPhotos, crewSphere } from '../items'

export function mount(root: HTMLElement) {
  definePhotoSphere()

  const el = document.createElement('us-photo-sphere') as PhotoSphereElement
  const apply = () => {
    el.items = crewSphere
    el.label = 'The crew'
    el.spin = -9
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.item.label)
  })
  root.append(el)
}
