<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SortableList from '@registry/vue/sortable-list.vue'
import { useLog } from '../../components/vue/log'
import { tracksList } from '../items'

const log = useLog()

</script>

<template>
  <SortableList :items="tracksList.slice(0, 3)" @reorder="(e) => log(`Moved ${e.item.label} to ${e.to + 1}`)" />
</template>
