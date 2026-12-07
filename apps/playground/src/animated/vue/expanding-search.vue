<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ExpandingSearch from '@registry/vue/expanding-search.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <ExpandingSearch @query="(e) => log(`Searching for “${e.query}”`)" />
</template>
