<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Kanban from '@registry/vue/kanban.vue'
import { useLog } from '../../components/vue/log'
import { kanbanColumns } from '../items'

const log = useLog()

</script>

<template>
  <Kanban :columns="kanbanColumns" @move="(e) => log(`${e.card.title} → ${e.to}`)"><template #card="{ card: item }"><span data-slot="kanban-card-title">{{ item.title }}</span><span class="kanban-own-meta"><i>{{ item.tag }}</i>#{{ item.id }}</span></template><template #header="{ column: item }"><b class="kanban-own-head">{{ item.title }}</b><span data-slot="kanban-count">{{ item.cards.length }}</span></template></Kanban>
</template>
