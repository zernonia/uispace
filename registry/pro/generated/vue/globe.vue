<script setup lang="ts">
// Generated from registry/pro/globe/globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL globe of dots that turns on its own; drag to spin it and it keeps your spin before easing back.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGlobe } from '@uispace/pro/globe'

const props = defineProps<{ color?: string; speed?: number }>()

const controller = createGlobe({
  color: props.color,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.color, (value) => controller.setColor(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'globe', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="globe" role="img" aria-label="A spinning globe" data-us="" ref="root">
    <canvas data-slot="globe-canvas" aria-hidden="true"></canvas>
  </div>
</template>
