<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { EmojiPickerSearch, EmojiPickerGrid, EmojiPickerEmpty, EmojiPickerTabs, EmojiPickerRoot } from '@registry/vue/emoji-picker-parts'
import { useLog } from '../../components/vue/log'

const log = useLog()
</script>

<template>
  <EmojiPickerRoot @pick="(e) => log(`Picked ${e.emoji} ${e.name}`)">
    <EmojiPickerSearch />
    <EmojiPickerGrid>
      <EmojiPickerEmpty>Nothing matches. Try “cat” or “heart”.</EmojiPickerEmpty>
    </EmojiPickerGrid>
    <EmojiPickerTabs />
  </EmojiPickerRoot>
</template>
