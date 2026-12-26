<script setup lang="ts">
// Generated from registry/pro/glass-blob/glass-blob.spec.mjs: edit the spec, then run `pnpm generate`.
// A liquid glass blob in iridescent colours; it swells toward the pointer and churns while held.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGlassBlob } from '@uispace/pro/glass-blob'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createGlassBlob({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'glass-blob', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="glass-blob" data-us="" ref="root">
    <canvas data-slot="glass-blob-canvas" aria-hidden="true"></canvas>
    <div data-slot="glass-blob-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
