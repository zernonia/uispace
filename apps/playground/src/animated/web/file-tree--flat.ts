// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFileTree, type FileTreeElement } from '@registry/web/file-tree'
import { log } from '../../components/web/log'
import { fileNodes } from '../items'

export function mount(root: HTMLElement) {
  defineFileTree()

  const el = document.createElement('us-file-tree') as FileTreeElement
  const apply = () => {
    el.items = fileNodes.slice(2)
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.path}`)
  })
  root.append(el)
}
