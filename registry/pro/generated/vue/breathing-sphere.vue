<script setup lang="ts">
// Generated from registry/pro/breathing-sphere/breathing-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A sphere of dots that slowly breathes; dots rise toward the pointer, holding makes it hold its breath.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBreathingSphere } from '@uispace/pro/breathing-sphere'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createBreathingSphere({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'breathing-sphere', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="breathing-sphere" data-us="" ref="root">
    <canvas data-slot="breathing-sphere-canvas" aria-hidden="true"></canvas>
    <div data-slot="breathing-sphere-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
