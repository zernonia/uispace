// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePromptInputParts } from '@registry/web/prompt-input-parts'
import { log } from '../../components/web/log'
import { promptModels } from '../items'

export function mount(root: HTMLElement) {
  definePromptInputParts()
  const host = document.createElement('div')
  host.innerHTML = "<us-prompt-input-root>\n  <us-prompt-input-toolbar>\n    <us-prompt-input-model-select></us-prompt-input-model-select>\n  </us-prompt-input-toolbar>\n  <us-prompt-input-attachments></us-prompt-input-attachments>\n  <us-prompt-input-textarea></us-prompt-input-textarea>\n  <us-prompt-input-toolbar>\n    <us-prompt-input-attach></us-prompt-input-attach>\n    <us-prompt-input-submit></us-prompt-input-submit>\n  </us-prompt-input-toolbar>\n</us-prompt-input-root>"
  const el = host.querySelector('us-prompt-input-root') as any
  el.models = promptModels
  el.addEventListener('send', (event: Event) => {
    const e = (event as CustomEvent).detail
    log(root, `Sent “${e.text}” to ${e.model}`)
  })
  el.addEventListener('stop', (event: Event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Stopped')
  })
  root.append(...host.childNodes)
}
