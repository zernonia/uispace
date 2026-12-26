<script setup lang="ts">
// Generated from registry/pro/puzzle-cube/puzzle-cube.spec.mjs: edit the spec, then run `pnpm generate`.
// A 3×3 twisty cube turning one layer at a time on its own; the pointer turns the cube and a click twists faster.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPuzzleCube } from '@uispace/pro/puzzle-cube'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createPuzzleCube({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'puzzle-cube', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="puzzle-cube" data-us="" ref="root">
    <canvas data-slot="puzzle-cube-canvas" aria-hidden="true"></canvas>
    <div data-slot="puzzle-cube-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
