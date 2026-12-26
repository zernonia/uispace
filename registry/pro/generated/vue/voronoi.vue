<script setup lang="ts">
// Generated from registry/pro/voronoi/voronoi.spec.mjs: edit the spec, then run `pnpm generate`.
// Living cells with glowing seams; the cell under the pointer lights up, holding makes them shiver.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createVoronoi } from '@uispace/pro/voronoi'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createVoronoi({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'voronoi', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="voronoi" data-us="" ref="root">
    <canvas data-slot="voronoi-canvas" aria-hidden="true"></canvas>
    <div data-slot="voronoi-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
