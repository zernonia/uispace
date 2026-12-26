<script setup lang="ts">
// Generated from registry/prose/prose.spec.mjs: edit the spec, then run `pnpm generate`.
// Readable typography for rich text you don't control: headings, lists, quotes, code and tables.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'
import { createProse } from '@uispace/core/prose'

const props = defineProps<{  }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createProse({
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'prose', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="prose" data-us="" ref="root">
    <slot>

    </slot>
  </div>
</template>
