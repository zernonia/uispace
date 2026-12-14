// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAudioPlayer, type AudioPlayerElement } from '@registry/web/audio-player'
import { log } from '../../components/web/log'
import { demoTone } from '../items'

export function mount(root: HTMLElement) {
  defineAudioPlayer()

  const el = document.createElement('us-audio-player') as AudioPlayerElement
  const apply = () => {
    el.src = demoTone
    el.track = 'Lofi tone'
  }
  apply()

  el.addEventListener('playchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.playing ? 'Playing' : 'Paused')
  })
  root.append(el)
}
