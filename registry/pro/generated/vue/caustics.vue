<script setup lang="ts">
// Generated from registry/pro/caustics/caustics.spec.mjs: edit the spec, then run `pnpm generate`.
// The shifting web of light on a pool floor; the pointer drags a ripple through the water.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCaustics } from '@uispace/pro/caustics'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createCaustics({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'caustics', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="caustics" data-us="" ref="root">
    <canvas data-slot="caustics-canvas" aria-hidden="true"></canvas>
    <div data-slot="caustics-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
