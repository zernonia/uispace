<script setup lang="ts">
// Generated from registry/pro/neon-sign/neon-sign.spec.mjs: edit the spec, then run `pnpm generate`.
// Your words in glowing glass tubes on a brick wall, humming and flickering with light washing the bricks; a click switches it off and it stutters back on.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNeonSign } from '@uispace/pro/neon-sign'

const props = defineProps<{ colors?: string[]; speed?: number; text?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createNeonSign({
  colors: props.colors,
  speed: props.speed,
  text: props.text,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
watch(() => props.text, (value) => controller.setText(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'neon-sign', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="neon-sign" data-us="" ref="root">
    <canvas data-slot="neon-sign-canvas" aria-hidden="true"></canvas>
    <div data-slot="neon-sign-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
