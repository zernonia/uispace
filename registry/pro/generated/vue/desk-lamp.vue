<script setup lang="ts">
// Generated from registry/pro/desk-lamp/desk-lamp.spec.mjs: edit the spec, then run `pnpm generate`.
// An articulated desk lamp that turns its head to watch the pointer, casting a warm pool of light on the desk; a click switches it off and on.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDeskLamp } from '@uispace/pro/desk-lamp'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createDeskLamp({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'desk-lamp', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="desk-lamp" data-us="" ref="root">
    <canvas data-slot="desk-lamp-canvas" aria-hidden="true"></canvas>
    <div data-slot="desk-lamp-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
