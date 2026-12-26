// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRichText, type RichTextElement } from '@registry/web/rich-text'
import { log } from '../../components/web/log'
import { boatNote } from '../items'

export function mount(root: HTMLElement) {
  defineRichText()
  let note = boatNote
  const el = document.createElement('us-rich-text') as RichTextElement
  const apply = () => {
    el.value = note
    el.label = 'Note to passengers'
    el.toolbar = false
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    note = e.value
    apply()
    log(root, `${e.words} words`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Empty page"
  b0.addEventListener('click', () => {
    note = ''
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "The note"
  b1.addEventListener('click', () => {
    note = boatNote
    apply()
  })
  row.append(b1)
  stack.append(el, row)
  root.append(stack)
}
