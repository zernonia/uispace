<script setup lang="ts">
// Generated from registry/pro/retro-tv/retro-tv.spec.mjs: edit the spec, then run `pnpm generate`.
// A chunky old television on a side table, its curved screen flickering with colour bars and scanlines; a click changes the channel through static.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRetroTv } from '@uispace/pro/retro-tv'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createRetroTv({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'retro-tv', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="retro-tv" data-us="" ref="root">
    <canvas data-slot="retro-tv-canvas" aria-hidden="true"></canvas>
    <div data-slot="retro-tv-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
