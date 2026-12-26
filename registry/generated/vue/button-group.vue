<script setup lang="ts">
// Generated from registry/button-group/button-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Buttons joined into one control, horizontal or vertical.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createButtonGroup } from '@uispace/core/button-group'

const props = defineProps<{ orientation?: 'horizontal' | 'vertical' }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createButtonGroup({
  orientation: props.orientation,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.orientation, (value) => controller.setOrientation(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'button-group', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div role="group" data-slot="button-group" data-us="" ref="root" :data-orientation="state.orientation ?? 'horizontal'">
    <slot>

    </slot>
  </div>
</template>
