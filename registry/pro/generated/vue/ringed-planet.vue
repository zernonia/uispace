<script setup lang="ts">
// Generated from registry/pro/ringed-planet/ringed-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A banded gas giant with a wide ring of dust and ice; the pointer tilts the view and holding spins the rings faster.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRingedPlanet } from '@uispace/pro/ringed-planet'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createRingedPlanet({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'ringed-planet', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="ringed-planet" data-us="" ref="root">
    <canvas data-slot="ringed-planet-canvas" aria-hidden="true"></canvas>
    <div data-slot="ringed-planet-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
