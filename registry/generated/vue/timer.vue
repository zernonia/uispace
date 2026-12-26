<script setup lang="ts">
// Generated from registry/timer/timer.spec.mjs: edit the spec, then run `pnpm generate`.
// A countdown with a draining ring, start, pause and reset, and a pulse when time is up.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTimer } from '@uispace/core/timer'

const props = defineProps<{ duration: number }>()
const emit = defineEmits<{ complete: [event: { duration: number }] }>()

const controller = createTimer({
  duration: props.duration,
  onComplete: (event) => emit('complete', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.duration, (value) => controller.setDuration(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'timer', controller: controller, agent: {'actions':{'toggle':'Start the countdown, or pause it.','reset':'Put the countdown back to the start.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="timer" data-us="" ref="root" :data-running="state.running ? '' : undefined" :data-done="state.done ? '' : undefined" :style="{ '--timer-progress': state.progress }">
    <div data-slot="timer-face" role="timer" :aria-label="state.label">
      <span data-slot="timer-ring" aria-hidden="true"></span>
      <span data-slot="timer-text">{{ state.text }}</span>
    </div>
    <div data-slot="timer-actions">
      <button type="button" data-slot="timer-toggle" @click="controller.toggle()">{{ state.running ? 'Pause' : 'Start' }}</button>
      <button type="button" data-slot="timer-reset" @click="controller.reset()">Reset</button>
    </div>
  </div>
</template>
