<script setup lang="ts">
// Generated from registry/dot-field/dot-field.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL grid of dots that swells around the pointer; a click sends a ripple rolling across it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDotField } from '@uispace/scenes/dot-field'

const props = defineProps<{ color?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createDotField({
  color: props.color,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.color, (value) => controller.setColor(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dot-field', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="dot-field" data-us="" ref="root">
    <canvas data-slot="dot-field-canvas" aria-hidden="true"></canvas>
    <div data-slot="dot-field-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
