<script setup lang="ts">
// Generated from registry/flip-clock/flip-clock.spec.mjs: edit the spec, then run `pnpm generate`.
// Split-flap digits for the time (or a countdown); each digit flips down when it changes.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFlipClock } from '@uispace/core/flip-clock'

const props = defineProps<{ to?: number }>()

const controller = createFlipClock({
  to: props.to,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.to, (value) => controller.setTo(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'flip-clock', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="flip-clock" role="timer" data-us="" ref="root" :aria-label="state.label">
    <span v-for="group in state.groups" :key="group.key" data-slot="flip-clock-group" aria-hidden="true">
      <span v-for="d in group.digits" :key="d.key" data-slot="flip-clock-digit">
        <span data-slot="flip-clock-top">{{ d.digit }}</span>
        <span data-slot="flip-clock-bottom">{{ d.previous }}</span>
        <span data-slot="flip-clock-flap-top">{{ d.previous }}</span>
        <span data-slot="flip-clock-flap-bottom">{{ d.digit }}</span>
      </span>
    </span>
  </div>
</template>
