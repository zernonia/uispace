// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineVoiceInput, type VoiceInputElement } from '@registry/web/voice-input'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineVoiceInput()

  const el = document.createElement('us-voice-input') as VoiceInputElement
  const apply = () => {
    el.sample = 'Remind me to water the plants on Friday, and ask Kenji whether the greenhouse key is still under the blue pot.'
    el.placeholder = 'Press the microphone and talk'
  }
  apply()

  el.addEventListener('stop', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.seconds}s: ${e.text || "nothing said"}`)
  })
  el.addEventListener('cancel', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Cancelled`)
  })
  root.append(el)
}
