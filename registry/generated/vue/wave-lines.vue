<script setup lang="ts">
// Generated from registry/wave-lines/wave-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Rows of fine lines that undulate and bunch up around the pointer.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createWaveLines } from '@uispace/scenes/wave-lines'

const props = defineProps<{ color?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createWaveLines({
  color: props.color,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.color, (value) => controller.setColor(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'wave-lines', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="wave-lines" data-us="" ref="root">
    <canvas data-slot="wave-lines-canvas" aria-hidden="true"></canvas>
    <div data-slot="wave-lines-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
