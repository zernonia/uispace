// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineClipTimeline, type ClipTimelineElement } from '@registry/web/clip-timeline'
import { log } from '../../components/web/log'
import { filmTracks, filmClips } from '../items'

export function mount(root: HTMLElement) {
  defineClipTimeline()

  const el = document.createElement('us-clip-timeline') as ClipTimelineElement
  const apply = () => {
    el.tracks = filmTracks
    el.clips = filmClips
    el.duration = 18
    el.time = 4.2
    el.label = 'Iceland, rough cut'
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.clips.length} clips`)
  })
  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.clip ? e.clip.label : 'Nothing chosen')
  })
  root.append(el)
}
