<script setup lang="ts">
// Generated from registry/pro/code-rain/code-rain.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of flickering glyphs falling, each led by a bright head; columns near the pointer glow, holding floods it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCodeRain } from '@uispace/pro/code-rain'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createCodeRain({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'code-rain', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="code-rain" data-us="" ref="root">
    <canvas data-slot="code-rain-canvas" aria-hidden="true"></canvas>
    <div data-slot="code-rain-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
