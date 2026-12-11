<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AiChat from '@registry/vue/ai-chat.vue'
import { useLog } from '../../components/vue/log'
import { chatMessages, assistantReplies, sourceLinks } from '../items'

const log = useLog()

</script>

<template>
  <AiChat :heading="'Ask the assistant'" :subheading="'It answers from your docs and cites them.'" :messages="chatMessages" :replies="assistantReplies" :sources="sourceLinks" @send="(e) => log(`Sent: ${e.text}`)" />
</template>
