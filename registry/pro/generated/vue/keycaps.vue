<script setup lang="ts">
// Generated from registry/pro/keycaps/keycaps.spec.mjs: edit the spec, then run `pnpm generate`.
// A slice of a mechanical keyboard whose keys sink under the pointer and spring back with glowing legends; a click ripples keypresses across it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createKeycaps } from '@uispace/pro/keycaps'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createKeycaps({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'keycaps', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="keycaps" data-us="" ref="root">
    <canvas data-slot="keycaps-canvas" aria-hidden="true"></canvas>
    <div data-slot="keycaps-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
