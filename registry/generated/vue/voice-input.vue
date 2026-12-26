<script setup lang="ts">
// Generated from registry/voice-input/voice-input.spec.mjs: edit the spec, then run `pnpm generate`.
// Talk instead of typing: the microphone opens into a live drawing of your voice, with the words arriving as you say them.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createVoiceInput } from '@uispace/core/voice-input'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ language?: string; transcribe?: boolean; text?: string; placeholder?: string; sample?: string }>(), { transcribe: undefined })
const emit = defineEmits<{ start: [event: object]; stop: [event: { text: string; seconds: number }]; cancel: [event: object]; error: [event: { reason: 'blocked' | 'missing' }] }>()

const controller = createVoiceInput({
  language: props.language,
  transcribe: props.transcribe,
  text: props.text,
  placeholder: props.placeholder,
  sample: props.sample,
  onStart: (event) => emit('start', event),
  onStop: (event) => emit('stop', event),
  onCancel: (event) => emit('cancel', event),
  onError: (event) => emit('error', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.language, (value) => controller.setLanguage(value))
watch(() => props.transcribe, (value) => controller.setTranscribe(value))
watch(() => props.text, (value) => controller.setText(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
watch(() => props.sample, (value) => controller.setSample(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'voice-input', controller: controller, agent: {'actions':{'finish':'Stop listening and keep the words.','cancel':'Stop and throw the words away.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="voice-input" role="group" aria-label="Voice input" data-us="" ref="root" :data-phase="state.phase">
    <p data-slot="voice-input-words" aria-live="polite">
      <template v-if="state.error">
        <span data-slot="voice-input-error">{{ state.error }}</span>
      </template>
      <template v-else>
        <span>
          <template v-if="state.text">
            <span>{{ state.said }} <i>{{ state.next }}</i></span>
          </template>
          <template v-else>
            <span data-slot="voice-input-hint">{{ state.on ? 'Listening…' : state.hint }}</span>
          </template>
        </span>
      </template>
    </p>
    <div data-slot="voice-input-bar">
      <button type="button" data-slot="voice-input-cancel" aria-label="Cancel" :inert="state.on ? undefined : true" @click="controller.cancel()"></button>
      <canvas data-slot="voice-input-wave" aria-hidden="true"></canvas>
      <time data-slot="voice-input-time">{{ state.time }}</time>
      <button type="button" data-slot="voice-input-button" :aria-label="state.label" :aria-pressed="state.on ? 'true' : 'false'" :aria-busy="state.wait ? 'true' : 'false'" @click="controller.toggle()"><i aria-hidden="true"></i></button>
    </div>
  </div>
</template>
