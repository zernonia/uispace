<script setup lang="ts">
// Generated from registry/pro/pendulum-wave/pendulum-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of pendulums of slightly different lengths drifting in and out of step into snakes, waves and chaos; a click lets them all go again.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPendulumWave } from '@uispace/pro/pendulum-wave'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createPendulumWave({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'pendulum-wave', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="pendulum-wave" data-us="" ref="root">
    <canvas data-slot="pendulum-wave-canvas" aria-hidden="true"></canvas>
    <div data-slot="pendulum-wave-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
