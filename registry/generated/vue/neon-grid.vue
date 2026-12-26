<script setup lang="ts">
// Generated from registry/neon-grid/neon-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing floor grid to the horizon; it lights up near the pointer and a click sends a ring across it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNeonGrid } from '@uispace/scenes/neon-grid'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createNeonGrid({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'neon-grid', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="neon-grid" data-us="" ref="root">
    <canvas data-slot="neon-grid-canvas" aria-hidden="true"></canvas>
    <div data-slot="neon-grid-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
