<script setup lang="ts">
// Generated from registry/pro/dither-gradient/dither-gradient.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing gradient through an 8x8 ordered dither in retro pixels; the pointer is a spotlight.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDitherGradient } from '@uispace/pro/dither-gradient'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createDitherGradient({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dither-gradient', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="dither-gradient" data-us="" ref="root">
    <canvas data-slot="dither-gradient-canvas" aria-hidden="true"></canvas>
    <div data-slot="dither-gradient-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
