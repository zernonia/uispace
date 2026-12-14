<script setup lang="ts">
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The category tabs: one jumps to its category, and the marker follows your scroll.
import { useEmojiPickerContext } from './emoji-picker-context'

const { controller, state } = useEmojiPickerContext('Tabs')
</script>

<template>
  <nav data-slot="emoji-picker-tabs" aria-label="Categories">
    <button v-for="t in state.tabs" :key="t.id" type="button" data-slot="emoji-picker-tab" :aria-label="t.label" :title="t.label" :aria-current="t.on ? 'true' : undefined" @click="controller.go(t.id)">{{ t.icon }}</button>
    <span data-slot="emoji-picker-marker" aria-hidden="true"></span>
  </nav>
</template>
