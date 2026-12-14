// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineVideoPlayer, type VideoPlayerElement } from '@registry/web/video-player'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineVideoPlayer()

  const el = document.createElement('us-video-player') as VideoPlayerElement
  const apply = () => {
    el.caption = 'Dock magnify, 30 seconds'
    el.duration = 30
  }
  apply()

  el.addEventListener('playchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.playing ? 'Playing' : 'Paused')
  })
  root.append(el)
}
