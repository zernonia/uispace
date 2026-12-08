<script setup lang="ts">
// Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createKanban, type KanbanColumn, type KanbanCard } from '@uiverse/core/kanban'

const props = defineProps<{ columns: KanbanColumn[] }>()
const emit = defineEmits<{ move: [event: { card: KanbanCard; from: string; to: string; index: number }] }>()

const controller = createKanban({
  columns: props.columns,
  onMove: (event) => emit('move', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.columns, (value) => controller.setColumns(value))
onMounted(() => controller.mount(root.value!))
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="kanban" ref="root">
    <section v-for="column in state.columns" :key="column.id" data-slot="kanban-column" :data-id="column.id" :aria-label="column.title">
      <header data-slot="kanban-column-head">
        <span>{{ column.title }}</span>
        <span data-slot="kanban-count">{{ column.cards.length }}</span>
      </header>
      <div data-slot="kanban-cards">
        <div v-for="card in column.cards" :key="card.id" data-slot="kanban-card" tabindex="0" role="button" :data-id="card.id" :aria-label="card.title" :data-dragging="state.dragging === card.id ? '' : undefined" :data-lifted="state.lifted === card.id ? '' : undefined" :aria-pressed="state.lifted === card.id ? 'true' : 'false'">
          <span data-slot="kanban-card-title">{{ card.title }}</span>
          <span v-if="card.tag" data-slot="kanban-card-tag">{{ card.tag ?? '' }}</span>
        </div>
      </div>
    </section>
  </div>
</template>
