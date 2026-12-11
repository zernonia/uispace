<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import EmojiPicker from '@registry/vue/emoji-picker.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <EmojiPicker :recent="['🎉', '🚀', '👍', '❤️', '😂']" @pick="(e) => log(`Picked ${e.emoji} ${e.name}`)" />
</template>
