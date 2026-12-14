<script setup lang="ts">
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The search field: typing filters every category; Down moves into the grid, Enter picks the first match.
import { useEmojiPickerContext } from './emoji-picker-context'

const { state } = useEmojiPickerContext('Search')
</script>

<template>
  <input type="search" data-slot="emoji-picker-search" autocomplete="off" :placeholder="state.placeholder" :aria-label="state.placeholder" />
</template>
