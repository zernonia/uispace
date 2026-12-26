<script setup lang="ts">
// Generated from registry/pro/hex-grid/hex-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A honeycomb lighting up in slow waves; cells glow near the pointer and a click sends a shockwave.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHexGrid } from '@uispace/pro/hex-grid'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createHexGrid({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hex-grid', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="hex-grid" data-us="" ref="root">
    <canvas data-slot="hex-grid-canvas" aria-hidden="true"></canvas>
    <div data-slot="hex-grid-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
