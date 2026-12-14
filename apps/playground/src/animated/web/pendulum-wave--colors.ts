// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePendulumWave, type PendulumWaveElement } from '@registry-pro/web/pendulum-wave'

export function mount(root: HTMLElement) {
  definePendulumWave()

  const el = document.createElement('us-pendulum-wave') as PendulumWaveElement
  el.innerHTML = "<strong class=\"pro-label\">Let them swing</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
