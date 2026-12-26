<script setup lang="ts">
// Generated from registry/pro/metaballs/metaballs.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL background of liquid blobs that drift and merge; one follows the pointer and pulls the rest in.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createMetaballs } from '@uispace/pro/metaballs'

const props = defineProps<{ colors?: string[] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createMetaballs({
  colors: props.colors,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'metaballs', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="metaballs" data-us="" ref="root">
    <canvas data-slot="metaballs-canvas" aria-hidden="true"></canvas>
    <div data-slot="metaballs-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
