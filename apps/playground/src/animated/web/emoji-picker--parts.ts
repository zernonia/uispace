// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineEmojiPickerParts } from '@registry/web/emoji-picker-parts'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineEmojiPickerParts()
  const host = document.createElement('div')
  host.innerHTML = "<us-emoji-picker-root>\n  <us-emoji-picker-search></us-emoji-picker-search>\n  <us-emoji-picker-grid>\n    <us-emoji-picker-empty>Nothing matches. Try “cat” or “heart”.</us-emoji-picker-empty>\n  </us-emoji-picker-grid>\n  <us-emoji-picker-tabs></us-emoji-picker-tabs>\n</us-emoji-picker-root>"
  const el = host.querySelector('us-emoji-picker-root') as any

  el.addEventListener('pick', (event: Event) => {
    const e = (event as CustomEvent).detail
    log(root, `Picked ${e.emoji} ${e.name}`)
  })
  root.append(...host.childNodes)
}
