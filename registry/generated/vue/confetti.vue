<script setup lang="ts">
// Generated from registry/confetti/confetti.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: clicking it bursts confetti from the click, tumbling and falling around it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createConfetti } from '@uispace/core/confetti'

const props = defineProps<{ colors?: string[] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createConfetti({
  colors: props.colors,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'confetti', controller: controller, agent: {'actions':{'burst':'Fire a burst of confetti from the centre.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span data-slot="confetti" data-us="" ref="root">
    <canvas data-slot="confetti-canvas" hidden aria-hidden="true"></canvas>
    <slot>

    </slot>
  </span>
</template>
