<script setup lang="ts">
// Generated from registry/sheet/sheet.spec.mjs: edit the spec, then run `pnpm generate`.
// A bottom sheet with snap points: drag or flick it between them, it rubber-bands past the ends, and its content scrolls only once it is fully open. Its handle is a button for the keyboard, Escape closes it and focus moves in and back.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSheet } from '@uispace/core/sheet'

const props = defineProps<{ snaps?: number[]; snap?: number }>()
const emit = defineEmits<{ snapChange: [event: { snap: number }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createSheet({
  snaps: props.snaps,
  snap: props.snap,
  onSnapChange: (event) => emit('snapChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.snaps, (value) => controller.setSnaps(value))
watch(() => props.snap, (value) => controller.setSnap(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sheet', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="sheet" data-us="" ref="root" :data-snap="state.snap">
    <div data-slot="sheet-backdrop"></div>
    <div data-slot="sheet-panel" role="dialog" aria-modal="false" aria-label="Sheet">
      <button type="button" data-slot="sheet-handle" aria-label="Resize sheet" aria-keyshortcuts="ArrowUp ArrowDown Home End"></button>
      <div data-slot="sheet-content" data-sheet-scroll="">
        <slot>

        </slot>
      </div>
    </div>
  </div>
</template>
