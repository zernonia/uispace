<script setup lang="ts">
// Generated from registry/nebula/nebula.spec.mjs: edit the spec, then run `pnpm generate`.
// Layered clouds of glowing gas over a star field with pointer parallax; holding lights a new star.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNebula } from '@uispace/scenes/nebula'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createNebula({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'nebula', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="nebula" data-us="" ref="root">
    <canvas data-slot="nebula-canvas" aria-hidden="true"></canvas>
    <div data-slot="nebula-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
