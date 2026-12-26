<script setup lang="ts">
// Generated from registry/pro/ferrofluid/ferrofluid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy drop of magnetic fluid growing spikes toward the pointer; holding pulls harder.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFerrofluid } from '@uispace/pro/ferrofluid'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createFerrofluid({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'ferrofluid', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="ferrofluid" data-us="" ref="root">
    <canvas data-slot="ferrofluid-canvas" aria-hidden="true"></canvas>
    <div data-slot="ferrofluid-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
