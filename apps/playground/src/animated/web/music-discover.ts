// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMusicDiscover, type MusicDiscoverElement } from '@registry/web/music-discover'
import { log } from '../../components/web/log'
import { albums } from '../items'

export function mount(root: HTMLElement) {
  defineMusicDiscover()

  const el = document.createElement('us-music-discover') as MusicDiscoverElement
  const apply = () => {
    el.heading = 'Find your next album'
    el.subheading = 'Right to keep, left to skip.'
    el.albums = albums
  }
  apply()

  el.addEventListener('keep', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Kept ${e.id}`)
  })
  root.append(el)
}
