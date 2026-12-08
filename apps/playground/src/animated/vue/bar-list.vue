<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import BarList from '@registry/vue/bar-list.vue'
import { topPages } from '../items'


</script>

<template>
  <BarList :data="topPages" :value-label="'views'" />
</template>
