<script setup lang="ts">
// Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createKanban, type KanbanColumn, type KanbanCard } from '@uispace/core/kanban'

const props = defineProps<{ columns: KanbanColumn[] }>()
const emit = defineEmits<{ move: [event: { card: KanbanCard; from: string; to: string; index: number }] }>()
defineSlots<{ card?(props: { card: KanbanCard }): unknown; header?(props: { column: KanbanColumn }): unknown }>()

const controller = createKanban({
  columns: props.columns,
  onMove: (event) => emit('move', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.columns, (value) => controller.setColumns(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'kanban', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="kanban" data-us="" ref="root">
    <section v-for="col in state.columns" :key="col.id" data-slot="kanban-column" :data-id="col.id" :aria-label="col.title">
      <header data-slot="kanban-column-head">
        <slot name="header" :column="col">
          <span>{{ col.title }}</span>
          <span data-slot="kanban-count">{{ col.cards.length }}</span>
        </slot>
      </header>
      <div data-slot="kanban-cards">
        <div v-for="c in col.cards" :key="c.id" data-slot="kanban-card" tabindex="0" role="button" :data-id="c.id" :data-dragging="state.dragging === c.id ? '' : undefined" :data-lifted="state.lifted === c.id ? '' : undefined" :aria-pressed="state.lifted === c.id ? 'true' : 'false'">
          <slot name="card" :card="c">
            <img v-if="c.image" data-slot="kanban-card-image" alt="" draggable="false" decoding="async" :src="c.image ?? ''" />
            <span data-slot="kanban-card-title">{{ c.title }}</span>
            <span v-if="c.tag || c.people" data-slot="kanban-card-foot">
              <span v-if="c.tag" data-slot="kanban-card-tag" :data-hue="c.hue === undefined ? undefined : ''" :style="{ '--hue': c.hue ?? 0 }">{{ c.tag ?? '' }}</span>
              <span v-if="c.people" data-slot="kanban-card-people">
                <img v-for="who in (c.people ?? [])" :key="who.name" draggable="false" decoding="async" :src="who.src ?? ''" :alt="who.name" />
              </span>
            </span>
          </slot>
        </div>
      </div>
    </section>
  </div>
</template>
