<script setup lang="ts">
// Generated from registry/grid-layout/grid-layout.spec.mjs: edit the spec, then run `pnpm generate`.
// Draggable, resizable tiles on a column grid after react-grid-layout: a placeholder shows where a tile lands, others move aside and float up, and the tile springs into place.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGridLayout, type GridItem } from '@uispace/core/grid-layout'

const props = defineProps<{ items: GridItem[]; cols?: number; rowHeight?: number; gap?: number }>()
const emit = defineEmits<{ layoutChange: [event: { items: GridItem[] }] }>()

const controller = createGridLayout({
  items: props.items,
  cols: props.cols,
  rowHeight: props.rowHeight,
  gap: props.gap,
  onLayoutChange: (event) => emit('layoutChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.cols, (value) => controller.setCols(value))
watch(() => props.rowHeight, (value) => controller.setRowHeight(value))
watch(() => props.gap, (value) => controller.setGap(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'grid-layout', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="grid-layout" data-us="" ref="root" :data-dragging="state.dragging || undefined">
    <div data-slot="grid-layout-board" :style="{ '--cols': state.cols, '--col': state.col, '--row': state.row, '--gap': state.gap, '--height': state.height }">
      <div v-if="state.placeholder" data-slot="grid-layout-placeholder" aria-hidden="true" :style="{ '--x': state.placeholder?.x ?? '0', '--y': state.placeholder?.y ?? '0', '--w': state.placeholder?.w ?? '1', '--h': state.placeholder?.h ?? '1' }"></div>
      <article v-for="t in state.tiles" :key="t.id" data-slot="grid-layout-item" tabindex="0" aria-roledescription="movable tile" :data-id="t.id" :aria-label="t.aria" :data-moving="t.moving ? '' : undefined" :data-mode="t.mode || undefined" :data-settling="t.settling ? '' : undefined" :data-static="t.locked ? '' : undefined" :style="{ '--x': t.x, '--y': t.y, '--w': t.w, '--h': t.h, '--dx': t.dx, '--dy': t.dy, '--pw': t.pw, '--ph': t.ph, '--c': t.color, '--i': t.index }">
        <header data-slot="grid-layout-handle">
          <span data-slot="grid-layout-grip" aria-hidden="true"></span>
          <b>{{ t.title }}</b>
        </header>
        <strong v-if="t.value" data-slot="grid-layout-value">{{ t.value }}</strong>
        <p v-if="t.description" data-slot="grid-layout-description">{{ t.description }}</p>
        <span v-if="!t.locked" data-slot="grid-layout-resize" aria-hidden="true"></span>
      </article>
    </div>
  </div>
</template>
