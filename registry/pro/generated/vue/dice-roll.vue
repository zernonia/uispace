<script setup lang="ts">
// Generated from registry/pro/dice-roll/dice-roll.spec.mjs: edit the spec, then run `pnpm generate`.
// Two dice on a felt tray; a click throws them tumbling across the felt to bounce off the rim and settle on a face.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDiceRoll } from '@uispace/pro/dice-roll'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createDiceRoll({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dice-roll', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="dice-roll" data-us="" ref="root">
    <canvas data-slot="dice-roll-canvas" aria-hidden="true"></canvas>
    <div data-slot="dice-roll-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
