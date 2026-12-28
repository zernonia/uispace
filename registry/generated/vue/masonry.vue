<script setup lang="ts">
// Generated from registry/masonry/masonry.spec.mjs: edit the spec, then run `pnpm generate`.
// Photos, notes and cards of any height in even columns, with no gaps. Tiles glide to their new places when you filter, add or resize, and more load as you near the end.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createMasonry, type MasonryItem, type MasonryPack } from '@uispace/core/masonry'

const props = defineProps<{ items: MasonryItem[]; columnWidth?: number; maxColumns?: number; gap?: number; pack?: MasonryPack; label?: string }>()
const emit = defineEmits<{ endReached: [event: { count: number }] }>()
defineSlots<{ item?(props: { item: MasonryItem }): unknown }>()

const controller = createMasonry({
  items: props.items,
  columnWidth: props.columnWidth,
  maxColumns: props.maxColumns,
  gap: props.gap,
  pack: props.pack,
  label: props.label,
  onEndReached: (event) => emit('endReached', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.columnWidth, (value) => controller.setColumnWidth(value))
watch(() => props.maxColumns, (value) => controller.setMaxColumns(value))
watch(() => props.gap, (value) => controller.setGap(value))
watch(() => props.pack, (value) => controller.setPack(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'masonry', controller: controller, agent: {'actions':[]} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="masonry" role="list" data-us="" ref="root" :aria-label="state.label || undefined" :style="{ '--masonry-min': state.min, '--masonry-gap': state.gap }">
    <div v-for="x in state.items" :key="x.id" data-slot="masonry-item" role="listitem" :data-id="x.id">
      <slot name="item" :item="x">
        <article data-slot="masonry-card" :data-tinted="x.color ? '' : undefined" :style="{ '--tint': x.color ?? '' }">
          <img v-if="x.image" data-slot="masonry-image" draggable="false" decoding="async" :src="x.image ?? ''" :alt="x.alt ?? ''" :width="x.width" :height="x.height" />
          <div v-if="x.title || x.text || x.meta" data-slot="masonry-words">
            <b v-if="x.title" data-slot="masonry-title">{{ x.title ?? '' }}</b>
            <p v-if="x.text" data-slot="masonry-text">{{ x.text ?? '' }}</p>
            <small v-if="x.meta" data-slot="masonry-meta">{{ x.meta ?? '' }}</small>
          </div>
          <a v-if="x.href" data-slot="masonry-link" :href="x.href ?? ''" :aria-label="x.title ?? x.alt ?? 'Open'"></a>
        </article>
      </slot>
    </div>
    <span data-slot="masonry-end" aria-hidden="true"></span>
  </div>
</template>
