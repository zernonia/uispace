<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DataList from '@registry/vue/data-list.vue'
import { dataEntries } from '../items'


</script>

<template>
  <DataList :items="dataEntries" :orientation="'vertical'" />
</template>
