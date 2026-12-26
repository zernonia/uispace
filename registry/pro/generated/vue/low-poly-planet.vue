<script setup lang="ts">
// Generated from registry/pro/low-poly-planet/low-poly-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted little world with seas, peaks, clouds and an atmosphere; the pointer turns it, holding spins it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLowPolyPlanet } from '@uispace/pro/low-poly-planet'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createLowPolyPlanet({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'low-poly-planet', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="low-poly-planet" data-us="" ref="root">
    <canvas data-slot="low-poly-planet-canvas" aria-hidden="true"></canvas>
    <div data-slot="low-poly-planet-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
