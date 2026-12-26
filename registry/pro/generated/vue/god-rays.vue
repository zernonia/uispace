<script setup lang="ts">
// Generated from registry/pro/god-rays/god-rays.spec.mjs: edit the spec, then run `pnpm generate`.
// Shafts of light breaking through a drifting canopy with dust in the beams; the pointer moves the light.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGodRays } from '@uispace/pro/god-rays'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createGodRays({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'god-rays', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="god-rays" data-us="" ref="root">
    <canvas data-slot="god-rays-canvas" aria-hidden="true"></canvas>
    <div data-slot="god-rays-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
