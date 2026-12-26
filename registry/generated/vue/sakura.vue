<script setup lang="ts">
// Generated from registry/sakura/sakura.spec.mjs: edit the spec, then run `pnpm generate`.
// Cherry blossom petals tumbling down through soft light; the pointer’s breeze blows them aside and a click sends a gust.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSakura } from '@uispace/scenes/sakura'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createSakura({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sakura', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="sakura" data-us="" ref="root">
    <canvas data-slot="sakura-canvas" aria-hidden="true"></canvas>
    <div data-slot="sakura-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
