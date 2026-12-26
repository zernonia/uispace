<script setup lang="ts">
// Generated from registry/ai-chat/ai-chat.spec.mjs: edit the spec, then run `pnpm generate`.
// An assistant chat: send a message and it answers after a moment of typing, with its sources listed beside the conversation.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAiChat, type ChatMessage, type Source } from '@uispace/core/blocks/ai-chat'
import Chat from './chat.vue'
import Sources from './sources.vue'

const props = defineProps<{ heading?: string; subheading?: string; messages: ChatMessage[]; replies?: string[]; sources?: Source[] }>()
const emit = defineEmits<{ send: [event: { text: string }] }>()

const controller = createAiChat({
  heading: props.heading,
  subheading: props.subheading,
  messages: props.messages,
  replies: props.replies,
  sources: props.sources,
  onSend: (event) => emit('send', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.messages, (value) => controller.setMessages(value))
watch(() => props.replies, (value) => controller.setReplies(value))
watch(() => props.sources, (value) => controller.setSources(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'ai-chat', controller: controller, agent: {'actions':{'send':'Send a message to the assistant: pass the text.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="ai-chat" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="ai-chat-grid">
      <Chat :messages="state.messages" :typing="state.typing" @send="controller.send($event.text)" />
      <article data-slot="block-panel" data-panel="sources">
        <header data-slot="block-panel-head">
          <h3>Sources</h3>
          <span data-slot="block-note">{{ state.count }}</span>
        </header>
        <Sources :items="state.sources" :open="true" />
      </article>
    </div>
  </section>
</template>
