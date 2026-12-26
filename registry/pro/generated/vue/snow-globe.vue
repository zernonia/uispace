<script setup lang="ts">
// Generated from registry/pro/snow-globe/snow-globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A glass globe around a tiny winter forest with snow drifting down; click to shake it and watch the snow settle.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSnowGlobe } from '@uispace/pro/snow-globe'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createSnowGlobe({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'snow-globe', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="snow-globe" data-us="" ref="root">
    <canvas data-slot="snow-globe-canvas" aria-hidden="true"></canvas>
    <div data-slot="snow-globe-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
