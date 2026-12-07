import { defineLightbox, type LightboxElement } from '@registry/web/lightbox'
import type { LightboxItem } from '@uiverse/core/lightbox'
import { log } from '../../components/web/log'
import { photos } from '../items'

export function mount(root: HTMLElement) {
  defineLightbox()
  const lightbox = document.createElement('uv-lightbox') as LightboxElement
  lightbox.items = photos
  lightbox.addEventListener('openchange', (e) => {
    const { item, open } = (e as CustomEvent<{ item: LightboxItem; open: boolean }>).detail
    log(root, `${open ? 'Opened' : 'Closed'} ${item.title}`)
  })
  root.append(lightbox)
}
