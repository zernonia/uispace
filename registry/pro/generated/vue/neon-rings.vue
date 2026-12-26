<script setup lang="ts">
// Generated from registry/pro/neon-rings/neon-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// Glowing rings receding like a tunnel of light; the tunnel bends toward the pointer and a click sends a pulse down it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNeonRings } from '@uispace/pro/neon-rings'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createNeonRings({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'neon-rings', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="neon-rings" data-us="" ref="root">
    <canvas data-slot="neon-rings-canvas" aria-hidden="true"></canvas>
    <div data-slot="neon-rings-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
