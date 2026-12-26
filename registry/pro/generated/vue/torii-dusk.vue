<script setup lang="ts">
// Generated from registry/pro/torii-dusk/torii-dusk.spec.mjs: edit the spec, then run `pnpm generate`.
// A vermilion shrine gate standing in still water at dusk, mist on the surface and lanterns drifting past; the pointer swings the view and a click brightens the lanterns.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createToriiDusk } from '@uispace/pro/torii-dusk'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createToriiDusk({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'torii-dusk', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="torii-dusk" data-us="" ref="root">
    <canvas data-slot="torii-dusk-canvas" aria-hidden="true"></canvas>
    <div data-slot="torii-dusk-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
