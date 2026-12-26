<script setup lang="ts">
// Generated from registry/support-chat/support-chat.spec.mjs: edit the spec, then run `pnpm generate`.
// Support chat: who is online, the conversation, and quick replies that send themselves.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSupportChat, type ChatMessage, type Avatar } from '@uispace/core/blocks/support-chat'
import AvatarStack from './avatar-stack.vue'
import Status from './status.vue'
import Chat from './chat.vue'

const props = defineProps<{ heading?: string; subheading?: string; messages: ChatMessage[]; agents: Avatar[]; quick?: string[]; answers?: Record<string, string> }>()
const emit = defineEmits<{ send: [event: { text: string }] }>()

const controller = createSupportChat({
  heading: props.heading,
  subheading: props.subheading,
  messages: props.messages,
  agents: props.agents,
  quick: props.quick,
  answers: props.answers,
  onSend: (event) => emit('send', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.messages, (value) => controller.setMessages(value))
watch(() => props.agents, (value) => controller.setAgents(value))
watch(() => props.quick, (value) => controller.setQuick(value))
watch(() => props.answers, (value) => controller.setAnswers(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'support-chat', controller: controller, agent: {'actions':{'send':'Send a message to support: pass the text.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="support-chat" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="support-chat-card">
      <header>
        <AvatarStack :items="state.agents" :max="3" />
        <div><b>Support</b><small>{{ state.reply }}</small></div>
        <Status status="online" label="Online" />
      </header>
      <Chat :messages="state.messages" :typing="state.typing" @send="controller.send($event.text)" />
      <div data-slot="support-chat-quick">
        <button v-for="x in state.quick" :key="x.id" type="button" @click="controller.send(x.q)">{{ x.q }}</button>
      </div>
    </div>
  </section>
</template>
