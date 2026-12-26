<script setup lang="ts">
// Generated from registry/chat/chat.spec.mjs: edit the spec, then run `pnpm generate`.
// Message bubbles grouped by sender, a typing indicator, and new messages that spring in from their side.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createChat, type ChatMessage } from '@uispace/core/chat'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ messages: ChatMessage[]; typing?: boolean }>(), { typing: undefined })
const emit = defineEmits<{ send: [event: { text: string }] }>()

const controller = createChat({
  messages: props.messages,
  typing: props.typing,
  onSend: (event) => emit('send', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.messages, (value) => controller.setMessages(value))
watch(() => props.typing, (value) => controller.setTyping(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'chat', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="chat" data-us="" ref="root">
    <div data-slot="chat-list" role="log" aria-live="polite" aria-label="Messages" tabindex="0">
      <div v-for="row in state.rows" :key="row.id" data-slot="chat-message" :data-from="row.from" :data-first="row.first ? '' : undefined" :data-last="row.last ? '' : undefined">
        <span data-slot="chat-bubble">{{ row.text }}</span>
        <span v-if="row.last && row.time" data-slot="chat-time">{{ row.time ?? '' }}</span>
      </div>
      <div v-if="state.typing" data-slot="chat-message" data-from="them" data-first="" data-last="">
        <span data-slot="chat-typing" role="img" aria-label="Typing"><i></i><i></i><i></i></span>
      </div>
    </div>
    <form data-slot="chat-form">
      <input data-slot="chat-input" placeholder="Message…" aria-label="Message" autocomplete="off" />
      <button type="submit" data-slot="chat-send" aria-label="Send">↑</button>
    </form>
  </div>
</template>
