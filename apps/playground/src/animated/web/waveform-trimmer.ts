// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineWaveformTrimmer, type WaveformTrimmerElement } from '@registry/web/waveform-trimmer'
import { log } from '../../components/web/log'
import { harbourTune } from '../items'

export function mount(root: HTMLElement) {
  defineWaveformTrimmer()

  const el = document.createElement('us-waveform-trimmer') as WaveformTrimmerElement
  const apply = () => {
    el.src = harbourTune
    el.name = 'Harbour, take 3'
    el.start = 1.6
    el.end = 4.8
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.cut ? "Cut" : "Keep"} ${e.start.toFixed(1)} to ${e.end.toFixed(1)}`)
  })
  el.addEventListener('save', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.name}, ${Math.round(e.file.size / 1024)} KB`)
  })
  root.append(el)
}
