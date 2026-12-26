<script setup lang="ts">
// Generated from registry/streaming-message/streaming-message.spec.mjs: edit the spec, then run `pnpm generate`.
// An AI answer that writes itself in, word by word, as real markdown at a steady pace. Then copy it, rate it, try again, or go back to the last answer.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createStreamingMessage } from '@uispace/core/streaming-message'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ answers: string[]; index?: number; streaming?: boolean; speed?: number; writeIn?: boolean }>(), { streaming: undefined, writeIn: undefined })
const emit = defineEmits<{ retry: [event: object]; rate: [event: { value: 'up' | 'down' | null }]; answerChange: [event: { index: number }] }>()

const controller = createStreamingMessage({
  answers: props.answers,
  index: props.index,
  streaming: props.streaming,
  speed: props.speed,
  writeIn: props.writeIn,
  onRetry: (event) => emit('retry', event),
  onRate: (event) => emit('rate', event),
  onAnswerChange: (event) => emit('answerChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.answers, (value) => controller.setAnswers(value))
watch(() => props.index, (value) => controller.setIndex(value))
watch(() => props.streaming, (value) => controller.setStreaming(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
watch(() => props.writeIn, (value) => controller.setWriteIn(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'streaming-message', controller: controller, agent: {'actions':{'copy':'Copy the answer.','retry':'Ask for another answer.','rate':'Rate the answer: pass \'up\' or \'down\'.','turn':'Show the answer before (-1) or after (1).','skip':'Show the rest at once.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <article data-slot="streaming-message" data-us="" ref="root" :data-busy="state.busy ? '' : undefined" :aria-busy="state.busy ? 'true' : 'false'">
    <div data-slot="streaming-message-text"></div>
    <footer data-slot="streaming-message-actions" :inert="state.busy ? true : undefined">
      <span v-if="state.many" data-slot="streaming-message-turn">
        <button type="button" data-icon="back" aria-label="Previous answer" :disabled="state.first" @click="controller.turn(-1)"></button>
        <span aria-live="polite">{{ state.place }}</span>
        <button type="button" data-icon="on" aria-label="Next answer" :disabled="state.last" @click="controller.turn(1)"></button>
      </span>
      <button type="button" :data-icon="state.copied ? 'done' : 'copy'" :aria-label="state.copied ? 'Copied' : 'Copy'" @click="controller.copy()"></button>
      <button type="button" data-icon="up" aria-label="Good answer" :aria-pressed="state.up ? 'true' : 'false'" @click="controller.rate('up')"></button>
      <button type="button" data-icon="down" aria-label="Bad answer" :aria-pressed="state.down ? 'true' : 'false'" @click="controller.rate('down')"></button>
      <button type="button" data-icon="retry" aria-label="Try again" @click="controller.retry()"></button>
    </footer>
  </article>
</template>
