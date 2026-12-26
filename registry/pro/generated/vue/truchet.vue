<script setup lang="ts">
// Generated from registry/pro/truchet/truchet.spec.mjs: edit the spec, then run `pnpm generate`.
// A woven maze of arcs whose tiles keep turning to rewire the paths; tiles turn as the pointer passes.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTruchet } from '@uispace/pro/truchet'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createTruchet({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'truchet', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="truchet" data-us="" ref="root">
    <canvas data-slot="truchet-canvas" aria-hidden="true"></canvas>
    <div data-slot="truchet-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
