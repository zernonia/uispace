// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineClipTimeline, type ClipTimelineElement } from '@registry/web/clip-timeline'
import { log } from '../../components/web/log'
import { filmTracks, filmClips, voiceTracks, voiceClips } from '../items'

export function mount(root: HTMLElement) {
  defineClipTimeline()

  const el = document.createElement('us-clip-timeline') as ClipTimelineElement
  const apply = () => {
    el.tracks = voiceTracks
    el.clips = voiceClips
    el.duration = 20
    el.time = 6
    el.label = 'Episode 12'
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
