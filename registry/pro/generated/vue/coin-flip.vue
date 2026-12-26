<script setup lang="ts">
// Generated from registry/pro/coin-flip/coin-flip.spec.mjs: edit the spec, then run `pnpm generate`.
// A heavy gold coin spinning on its edge on a dark table; a click tosses it high and it tumbles, lands and settles.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCoinFlip } from '@uispace/pro/coin-flip'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createCoinFlip({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'coin-flip', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="coin-flip" data-us="" ref="root">
    <canvas data-slot="coin-flip-canvas" aria-hidden="true"></canvas>
    <div data-slot="coin-flip-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
