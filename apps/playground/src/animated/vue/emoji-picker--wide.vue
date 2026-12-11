<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import EmojiPicker from '@registry/vue/emoji-picker.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <EmojiPicker :columns="10" :placeholder="'Find a reaction…'" @pick="(e) => log(`Picked ${e.emoji} ${e.name}`)" />
</template>
