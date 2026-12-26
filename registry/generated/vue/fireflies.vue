<script setup lang="ts">
// Generated from registry/fireflies/fireflies.spec.mjs: edit the spec, then run `pnpm generate`.
// Soft lights drifting and blinking in the dark; they swarm around the pointer and flare while held.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFireflies } from '@uispace/scenes/fireflies'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createFireflies({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'fireflies', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="fireflies" data-us="" ref="root">
    <canvas data-slot="fireflies-canvas" aria-hidden="true"></canvas>
    <div data-slot="fireflies-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
