// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDiffViewer, type DiffViewerElement } from '@registry/web/diff-viewer'
import { diffBefore, diffAfter } from '../items'

export function mount(root: HTMLElement) {
  defineDiffViewer()

  const el = document.createElement('us-diff-viewer') as DiffViewerElement
  const apply = () => {
    el.original = diffBefore
    el.changed = diffAfter
    el.file = 'src/spring.ts'
    el.mode = 'split'
  }
  apply()


  root.append(el)
}
