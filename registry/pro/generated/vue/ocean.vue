<script setup lang="ts">
// Generated from registry/pro/ocean/ocean.spec.mjs: edit the spec, then run `pnpm generate`.
// Open water at dusk with long swells and foam under a low sun; the pointer moves the sun, holding whips up the sea.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createOcean } from '@uispace/pro/ocean'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createOcean({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'ocean', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="ocean" data-us="" ref="root">
    <canvas data-slot="ocean-canvas" aria-hidden="true"></canvas>
    <div data-slot="ocean-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
