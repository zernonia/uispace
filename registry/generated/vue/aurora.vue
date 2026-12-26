<script setup lang="ts">
// Generated from registry/aurora/aurora.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL background of slow, folded colour curtains that lean toward the pointer. Content sits on top.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAurora } from '@uispace/scenes/aurora'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createAurora({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'aurora', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="aurora" data-us="" ref="root">
    <canvas data-slot="aurora-canvas" aria-hidden="true"></canvas>
    <div data-slot="aurora-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
