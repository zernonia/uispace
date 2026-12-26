<script setup lang="ts">
// Generated from registry/flow-lines/flow-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Fine streaks combed along a slowly turning current; the pointer stirs a vortex into the flow.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFlowLines } from '@uispace/scenes/flow-lines'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createFlowLines({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'flow-lines', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="flow-lines" data-us="" ref="root">
    <canvas data-slot="flow-lines-canvas" aria-hidden="true"></canvas>
    <div data-slot="flow-lines-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
