<script setup lang="ts">
// Generated from registry/pro/plasma/plasma.spec.mjs: edit the spec, then run `pnpm generate`.
// Interfering sine fields in the theme colours; the pointer adds its own wave source.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPlasma } from '@uispace/pro/plasma'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createPlasma({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'plasma', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="plasma" data-us="" ref="root">
    <canvas data-slot="plasma-canvas" aria-hidden="true"></canvas>
    <div data-slot="plasma-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
