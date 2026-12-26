<script setup lang="ts">
// Generated from registry/pro/light-ribbons/light-ribbons.spec.mjs: edit the spec, then run `pnpm generate`.
// Silky ribbons of light weaving and twisting; they bend toward the pointer and dance while held.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLightRibbons } from '@uispace/pro/light-ribbons'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createLightRibbons({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'light-ribbons', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="light-ribbons" data-us="" ref="root">
    <canvas data-slot="light-ribbons-canvas" aria-hidden="true"></canvas>
    <div data-slot="light-ribbons-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
