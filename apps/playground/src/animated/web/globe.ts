import { defineGlobe } from '@registry-pro/web/globe'

export function mount(root: HTMLElement) {
  defineGlobe()
  root.append(document.createElement('uv-globe'))
}
