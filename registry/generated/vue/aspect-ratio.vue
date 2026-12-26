<script setup lang="ts">
// Generated from registry/aspect-ratio/aspect-ratio.spec.mjs: edit the spec, then run `pnpm generate`.
// Keeps its content at a ratio (16 / 9 by default) at any width.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAspectRatio } from '@uispace/core/aspect-ratio'

const props = defineProps<{ ratio?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createAspectRatio({
  ratio: props.ratio,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.ratio, (value) => controller.setRatio(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'aspect-ratio', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="aspect-ratio" data-us="" ref="root" :style="{ '--aspect-ratio': state.ratio ?? 16 / 9 }">
    <slot>

    </slot>
  </div>
</template>
