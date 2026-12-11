<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import KanbanBoard from '@registry/vue/kanban-board.vue'
import { useLog } from '../../components/vue/log'
import { kanbanColumns, boardPeople } from '../items'

const log = useLog()

</script>

<template>
  <KanbanBoard :heading="'Sprint 14'" :subheading="'Drag cards between columns.'" :columns="kanbanColumns" :people="boardPeople" @move="(e) => log(`${e.card}: ${e.from} → ${e.to}`)" />
</template>
