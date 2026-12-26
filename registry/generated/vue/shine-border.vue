<script setup lang="ts">
// Generated from registry/shine-border/shine-border.spec.mjs: edit the spec, then run `pnpm generate`.
// A light that runs around the border of whatever is inside.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'
import { createShineBorder } from '@uispace/core/shine-border'

const props = defineProps<{  }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createShineBorder({
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'shine-border', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="shine-border" data-us="" ref="root">
    <div data-slot="shine-border-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
