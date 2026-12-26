<script setup lang="ts">
// Generated from registry/topography/topography.spec.mjs: edit the spec, then run `pnpm generate`.
// An animated contour map with heavier index lines; the pointer raises a hill, holding raises it higher.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTopography } from '@uispace/scenes/topography'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createTopography({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'topography', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="topography" data-us="" ref="root">
    <canvas data-slot="topography-canvas" aria-hidden="true"></canvas>
    <div data-slot="topography-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
