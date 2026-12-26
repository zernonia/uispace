<script setup lang="ts">
// Generated from registry/ripple-rings/ripple-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// A dark pool where every click drops a stone; rings spread, cross and catch the light.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRippleRings } from '@uispace/scenes/ripple-rings'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createRippleRings({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'ripple-rings', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="ripple-rings" data-us="" ref="root">
    <canvas data-slot="ripple-rings-canvas" aria-hidden="true"></canvas>
    <div data-slot="ripple-rings-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
