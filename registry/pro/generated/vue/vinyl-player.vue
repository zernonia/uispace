<script setup lang="ts">
// Generated from registry/pro/vinyl-player/vinyl-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A turntable with grooves catching a moving sheen as the record spins; a click lifts or drops the tonearm and the platter spins up or winds down.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createVinylPlayer } from '@uispace/pro/vinyl-player'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createVinylPlayer({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'vinyl-player', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="vinyl-player" data-us="" ref="root">
    <canvas data-slot="vinyl-player-canvas" aria-hidden="true"></canvas>
    <div data-slot="vinyl-player-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
