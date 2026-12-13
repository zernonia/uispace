// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePromptInput, type PromptInputElement } from '@registry/web/prompt-input'
import { log } from '../../components/web/log'
import { promptModels } from '../items'

export function mount(root: HTMLElement) {
  definePromptInput()
  let loading = false
  const el = document.createElement('us-prompt-input') as PromptInputElement
  const apply = () => {
    el.models = promptModels
    el.loading = loading
    el.placeholder = 'Describe the change you want…'
    el.model = 'haiku'
  }
  apply()
  el.addEventListener('send', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Sent “${e.text}” to ${e.model}`)
  })
  el.addEventListener('stop', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Stopped')
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Toggle streaming"
  b0.addEventListener('click', () => {
    loading = !loading
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}
