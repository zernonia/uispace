// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineEmojiPicker, type EmojiPickerElement } from '@registry/web/emoji-picker'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineEmojiPicker()

  const el = document.createElement('us-emoji-picker') as EmojiPickerElement
  const apply = () => {
    el.recent = ['🎉', '🚀', '👍', '❤️', '😂']
  }
  apply()

  el.addEventListener('pick', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Picked ${e.emoji} ${e.name}`)
  })
  root.append(el)
}
