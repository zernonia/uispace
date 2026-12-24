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
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-track"
  scene.innerHTML = "<img class=\"scene-cover\" alt=\"\" src=\"https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=75\" /><span class=\"scene-who\"><b>Low Tide</b><small>Ines Moreau · Shoreline EP</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
