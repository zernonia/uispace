<script setup lang="ts">
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The emoji under the pointer or focus, and its name.
import { useEmojiPickerContext } from './emoji-picker-context'

const { state } = useEmojiPickerContext('Preview')
</script>

<template>
  <footer data-slot="emoji-picker-preview" aria-live="polite">
    <span data-slot="emoji-picker-preview-emoji" aria-hidden="true">{{ state.preview }}</span>
    <span data-slot="emoji-picker-preview-name">{{ state.previewName }}</span>
  </footer>
</template>
