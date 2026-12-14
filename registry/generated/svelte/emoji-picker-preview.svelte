<script lang="ts">
  // Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
  // The emoji under the pointer or focus, and its name.
  import { getEmojiPickerContext } from './emoji-picker-context'

  const context = getEmojiPickerContext('Preview')
  let view = $derived(context.state)
</script>

<footer data-slot="emoji-picker-preview" aria-live="polite">
  <span data-slot="emoji-picker-preview-emoji" aria-hidden="true">{view.preview}</span>
  <span data-slot="emoji-picker-preview-name">{view.previewName}</span>
</footer>
