<script setup lang="ts">
// Generated from registry/pro/glass-cubes/glass-cubes.spec.mjs: edit the spec, then run `pnpm generate`.
// Rounded glass cubes tumbling in studio light; they drift away from the pointer and scatter on a click.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGlassCubes } from '@uispace/pro/glass-cubes'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createGlassCubes({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'glass-cubes', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="glass-cubes" data-us="" ref="root">
    <canvas data-slot="glass-cubes-canvas" aria-hidden="true"></canvas>
    <div data-slot="glass-cubes-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
