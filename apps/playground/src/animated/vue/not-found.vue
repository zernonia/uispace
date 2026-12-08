<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import NotFound from '@registry/vue/not-found.vue'
import { useLog } from '../../components/vue/log'
import { lostLinks } from '../items'

const log = useLog()

</script>

<template>
  <NotFound :title="'This page drifted off'" :subtitle="'The link may be old, or the page moved. Try a search, or start from one of these.'" :links="lostLinks" @find="(e) => log(`Searched ${e.query}`)" @navigate="(e) => log(`Went to ${e.id}`)" />
</template>
