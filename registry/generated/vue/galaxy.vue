<script setup lang="ts">
// Generated from registry/galaxy/galaxy.spec.mjs: edit the spec, then run `pnpm generate`.
// A spiral galaxy of glowing stars, inner ones orbiting faster; the pointer tilts the disc.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGalaxy } from '@uispace/scenes/galaxy'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createGalaxy({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'galaxy', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="galaxy" data-us="" ref="root">
    <canvas data-slot="galaxy-canvas" aria-hidden="true"></canvas>
    <div data-slot="galaxy-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
