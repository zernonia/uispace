// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePhotoPile, type PhotoPileElement } from '@registry/web/photo-pile'
import { log } from '../../components/web/log'
import { pilePhotos } from '../items'

export function mount(root: HTMLElement) {
  definePhotoPile()

  const el = document.createElement('us-photo-pile') as PhotoPileElement
  const apply = () => {
    el.photos = pilePhotos
    el.label = 'Iceland, winter'
  }
  apply()

  el.addEventListener('pick', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Picked up ${e.id}`)
  })
  root.append(el)
}
