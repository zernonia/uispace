<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Chat from '@registry/vue/chat.vue'
import { useLog } from '../../components/vue/log'
import { chatMessages, addReply, sayIn } from '../items'

const log = useLog()
const messages = ref(chatMessages)
const typing = ref(false)
</script>

<template>
  <div data-slot="stack">
    <Chat :messages="messages" :typing="typing" @send="(e) => { messages = sayIn(messages, e.text); log(`You sent “${e.text}”`) }" />
    <div data-slot="controls"><button type="button" @click="messages = addReply(messages)">New message</button><button type="button" @click="typing = !typing">Typing</button></div>
  </div>
</template>
