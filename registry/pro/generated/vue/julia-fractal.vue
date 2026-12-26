<script setup lang="ts">
// Generated from registry/pro/julia-fractal/julia-fractal.spec.mjs: edit the spec, then run `pnpm generate`.
// An endlessly shifting Julia set; the pointer sets its constant and holding zooms in.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createJuliaFractal } from '@uispace/pro/julia-fractal'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createJuliaFractal({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'julia-fractal', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="julia-fractal" data-us="" ref="root">
    <canvas data-slot="julia-fractal-canvas" aria-hidden="true"></canvas>
    <div data-slot="julia-fractal-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
