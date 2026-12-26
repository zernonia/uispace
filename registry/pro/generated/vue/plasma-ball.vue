<script setup lang="ts">
// Generated from registry/pro/plasma-ball/plasma-ball.spec.mjs: edit the spec, then run `pnpm generate`.
// A glass globe of lightning tendrils; one reaches for the pointer and holding makes them crackle.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPlasmaBall } from '@uispace/pro/plasma-ball'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createPlasmaBall({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'plasma-ball', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="plasma-ball" data-us="" ref="root">
    <canvas data-slot="plasma-ball-canvas" aria-hidden="true"></canvas>
    <div data-slot="plasma-ball-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
