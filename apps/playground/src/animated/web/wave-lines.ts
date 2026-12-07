// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineWaveLines, type WaveLinesElement } from '@registry-pro/web/wave-lines'

export function mount(root: HTMLElement) {
  defineWaveLines()

  const el = document.createElement('uv-wave-lines') as WaveLinesElement
  el.innerHTML = "<strong class=\"pro-label\">Lines that listen</strong>"
  const apply = () => {
    // no props
  }
  apply()

  root.append(el)
}
