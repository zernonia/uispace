<script setup lang="ts">
// Generated from registry/pro/black-hole/black-hole.spec.mjs: edit the spec, then run `pnpm generate`.
// A black hole whose accretion disk bends over and under its shadow; the pointer tilts the view, holding feeds it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBlackHole } from '@uispace/pro/black-hole'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createBlackHole({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'black-hole', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="black-hole" data-us="" ref="root">
    <canvas data-slot="black-hole-canvas" aria-hidden="true"></canvas>
    <div data-slot="black-hole-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
