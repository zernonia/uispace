<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Kanban from '@registry/vue/kanban.vue'
import { useLog } from '../../components/vue/log'
import { kanbanColumns } from '../items'

const log = useLog()

</script>

<template>
  <Kanban :columns="kanbanColumns.slice(0, 2)" @move="(e) => log(`${e.card.title} → ${e.to}`)" />
</template>
