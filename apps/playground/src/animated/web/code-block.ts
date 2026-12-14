// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCodeBlock, type CodeBlockElement } from '@registry/web/code-block'
import { log } from '../../components/web/log'
import { codeSample } from '../items'

export function mount(root: HTMLElement) {
  defineCodeBlock()

  const el = document.createElement('us-code-block') as CodeBlockElement
  const apply = () => {
    el.code = codeSample
    el.filename = 'Trips.tsx'
    el.highlight = '6-9'
  }
  apply()

  el.addEventListener('copied', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Copied the code')
  })
  root.append(el)
}
