<script setup lang="ts">
// Generated from registry/voxel-wave/voxel-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A field of little cubes rising and falling in a wave; cubes jump under the pointer and a click rolls a ripple outward.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createVoxelWave } from '@uispace/scenes/voxel-wave'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createVoxelWave({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'voxel-wave', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="voxel-wave" data-us="" ref="root">
    <canvas data-slot="voxel-wave-canvas" aria-hidden="true"></canvas>
    <div data-slot="voxel-wave-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
