<script setup lang="ts">
// Generated from registry/pro/point-wave/point-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A sea of glowing points rolling in waves; a swell rises under the pointer and each click drops a spreading ring.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPointWave } from '@uispace/pro/point-wave'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createPointWave({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'point-wave', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="point-wave" data-us="" ref="root">
    <canvas data-slot="point-wave-canvas" aria-hidden="true"></canvas>
    <div data-slot="point-wave-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
