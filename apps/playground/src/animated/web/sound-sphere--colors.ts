// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSoundSphere, type SoundSphereElement } from '@registry-pro/web/sound-sphere'

export function mount(root: HTMLElement) {
  defineSoundSphere()

  const el = document.createElement('us-sound-sphere') as SoundSphereElement
  el.innerHTML = "<strong class=\"pro-label\">Feel the beat</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
