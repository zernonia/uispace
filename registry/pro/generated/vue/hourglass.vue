<script setup lang="ts">
// Generated from registry/pro/hourglass/hourglass.spec.mjs: edit the spec, then run `pnpm generate`.
// Sand pouring in a thin stream from one bulb to the other as a pile grows below; a click flips the glass with a spin.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHourglass } from '@uispace/pro/hourglass'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createHourglass({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hourglass', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="hourglass" data-us="" ref="root">
    <canvas data-slot="hourglass-canvas" aria-hidden="true"></canvas>
    <div data-slot="hourglass-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
