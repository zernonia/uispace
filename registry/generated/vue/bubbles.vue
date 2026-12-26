<script setup lang="ts">
// Generated from registry/bubbles/bubbles.spec.mjs: edit the spec, then run `pnpm generate`.
// Soap bubbles rising and swaying, their films swirling with colour; click one to pop it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBubbles } from '@uispace/scenes/bubbles'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createBubbles({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'bubbles', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="bubbles" data-us="" ref="root">
    <canvas data-slot="bubbles-canvas" aria-hidden="true"></canvas>
    <div data-slot="bubbles-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
