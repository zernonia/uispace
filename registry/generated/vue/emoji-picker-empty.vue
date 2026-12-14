<script setup lang="ts">
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Shown when a search finds nothing; its children replace the default message.
import { useEmojiPickerContext } from './emoji-picker-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { state } = useEmojiPickerContext('Empty')
</script>

<template>
  <p v-if="state.none" data-slot="emoji-picker-empty">
    <slot>
      No emoji for “
      {{ state.q }}
      ”.
    </slot>
  </p>
</template>
