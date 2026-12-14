// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHoverPreview, type HoverPreviewElement } from '@registry/web/hover-preview'
import { projects } from '../items'

export function mount(root: HTMLElement) {
  defineHoverPreview()

  const el = document.createElement('us-hover-preview') as HoverPreviewElement
  const apply = () => {
    el.items = projects
  }
  apply()


  root.append(el)
}
