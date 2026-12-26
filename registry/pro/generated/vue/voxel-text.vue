<script setup lang="ts">
// Generated from registry/pro/voxel-text/voxel-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Your word built from glossy blocks that tumble in and lock into place; the pointer pushes blocks aside and a click blows the word apart.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createVoxelText } from '@uispace/pro/voxel-text'

const props = defineProps<{ colors?: string[]; speed?: number; text?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createVoxelText({
  colors: props.colors,
  speed: props.speed,
  text: props.text,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
watch(() => props.text, (value) => controller.setText(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'voxel-text', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="voxel-text" data-us="" ref="root">
    <canvas data-slot="voxel-text-canvas" aria-hidden="true"></canvas>
    <div data-slot="voxel-text-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
