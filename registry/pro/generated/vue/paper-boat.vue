<script setup lang="ts">
// Generated from registry/pro/paper-boat/paper-boat.spec.mjs: edit the spec, then run `pnpm generate`.
// A folded paper boat bobbing on a rainy puddle with rings spreading where drops land; rain falls under the pointer and a click rocks the boat.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPaperBoat } from '@uispace/pro/paper-boat'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createPaperBoat({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'paper-boat', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="paper-boat" data-us="" ref="root">
    <canvas data-slot="paper-boat-canvas" aria-hidden="true"></canvas>
    <div data-slot="paper-boat-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
