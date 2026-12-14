// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The emoji under the pointer or focus, and its name.
import type { JSX } from '@solidjs/web'
import { useEmojiPickerContext } from './emoji-picker-context'

export interface EmojiPickerPreviewProps {
}

export function EmojiPickerPreview() {
  const { state } = useEmojiPickerContext('Preview')

  return (
    <footer data-slot="emoji-picker-preview" aria-live="polite">
      <span data-slot="emoji-picker-preview-emoji" aria-hidden="true">{state().preview}</span>
      <span data-slot="emoji-picker-preview-name">{state().previewName}</span>
    </footer>
  )
}
