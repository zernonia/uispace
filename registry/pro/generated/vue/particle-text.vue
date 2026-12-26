<script setup lang="ts">
// Generated from registry/pro/particle-text/particle-text.spec.mjs: edit the spec, then run `pnpm generate`.
// A word drawn in WebGL particles that spring into place, scatter from the pointer, and fly into the next word when the text changes.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createParticleText } from '@uispace/pro/particle-text'

const props = defineProps<{ text: string; color?: string }>()

const controller = createParticleText({
  text: props.text,
  color: props.color,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.text, (value) => controller.setText(value))
watch(() => props.color, (value) => controller.setColor(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'particle-text', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="particle-text" role="img" data-us="" ref="root" :aria-label="state.text">
    <canvas data-slot="particle-text-canvas" aria-hidden="true"></canvas>
  </div>
</template>
