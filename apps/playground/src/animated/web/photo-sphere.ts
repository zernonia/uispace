// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePhotoSphere, type PhotoSphereElement } from '@registry/web/photo-sphere'
import { log } from '../../components/web/log'
import { worldPhotos } from '../items'

export function mount(root: HTMLElement) {
  definePhotoSphere()

  const el = document.createElement('us-photo-sphere') as PhotoSphereElement
  const apply = () => {
    el.items = worldPhotos
    el.label = 'Places we went'
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.item.label)
  })
  root.append(el)
}
