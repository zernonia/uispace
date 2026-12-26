<script setup lang="ts">
// Generated from registry/starfield/starfield.spec.mjs: edit the spec, then run `pnpm generate`.
// Stars rushing past; the pointer steers, and holding it down engages warp.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createStarfield } from '@uispace/scenes/starfield'

const props = defineProps<{ color?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createStarfield({
  color: props.color,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.color, (value) => controller.setColor(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'starfield', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="starfield" data-us="" ref="root">
    <canvas data-slot="starfield-canvas" aria-hidden="true"></canvas>
    <div data-slot="starfield-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
