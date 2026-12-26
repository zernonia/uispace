<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FilterBuilder from '@registry/vue/filter-builder.vue'
import { useLog } from '../../components/vue/log'
import { filterFields, filterStart, filterFlat } from '../items'

const log = useLog()

</script>

<template>
  <FilterBuilder :fields="filterFields" :value="filterFlat" :depth="1" @value-change="(e) => log(`${e.count} rules, joined by ${e.value.join}`)" />
</template>
