<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CommitList from '@registry/vue/commit-list.vue'
import { useLog } from '../../components/vue/log'
import { commits } from '../items'

const log = useLog()

</script>

<template>
  <CommitList :commits="commits" @copy="(e) => log(`Copied ${e.sha.slice(0, 7)}`)" />
</template>
