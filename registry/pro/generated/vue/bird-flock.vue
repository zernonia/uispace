<script setup lang="ts">
// Generated from registry/pro/bird-flock/bird-flock.spec.mjs: edit the spec, then run `pnpm generate`.
// A murmuration of paper birds wheeling across a dusk sky; the flock chases the pointer and startles on a click.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBirdFlock } from '@uispace/pro/bird-flock'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createBirdFlock({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'bird-flock', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="bird-flock" data-us="" ref="root">
    <canvas data-slot="bird-flock-canvas" aria-hidden="true"></canvas>
    <div data-slot="bird-flock-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
