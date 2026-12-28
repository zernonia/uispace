// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFlipbook, type FlipbookElement } from '@registry/web/flipbook'
import { log } from '../../components/web/log'
import { northMagazine } from '../items'

export function mount(root: HTMLElement) {
  defineFlipbook()

  const el = document.createElement('us-flipbook') as FlipbookElement
  const apply = () => {
    el.pages = northMagazine
    el.page = 3
    el.label = 'North, issue nine'
  }
  apply()

  el.addEventListener('pagechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Page ${e.page + 1}`)
  })
  root.append(el)
}
