// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBannerAnnouncement, type BannerAnnouncementElement } from '@registry/web/banner-announcement'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineBannerAnnouncement()

  const el = document.createElement('us-banner-announcement') as BannerAnnouncementElement
  const apply = () => {
    el.tag = 'New'
    el.text = 'Twenty new blocks just landed, from pricing sliders to cookie notices.'
    el.link = 'See what’s new'
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Opened the announcement')
  })
  el.addEventListener('dismiss', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Dismissed')
  })
  root.append(el)
}
