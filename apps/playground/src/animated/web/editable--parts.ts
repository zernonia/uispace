// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineEditableParts } from '@registry/web/editable-parts'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineEditableParts()
  const host = document.createElement('div')
  host.innerHTML = "<div class=\"demo-scene scene-field\">\n  <img class=\"scene-wide\" alt=\"\" src=\"https://images.unsplash.com/photo-1600759487717-62bbb608106e?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75\" /><small class=\"scene-eyebrow\">Album name</small>\n  <us-editable-root>\n    <us-editable-preview></us-editable-preview>\n    <us-editable-input></us-editable-input>\n    <us-editable-edit></us-editable-edit>\n    <us-editable-submit>Save</us-editable-submit>\n    <us-editable-cancel></us-editable-cancel>\n  </us-editable-root>\n  <p class=\"scene-hint\">Click to rename · Enter saves · Esc cancels</p>\n</div>"
  const el = host.querySelector('us-editable-root') as any
  el.value = 'Lavender, July'
  el.addEventListener('valuechange', (event: Event) => {
    const e = (event as CustomEvent).detail
    log(root, `Renamed to “${e.value}”`)
  })
  root.append(...host.childNodes)
}
