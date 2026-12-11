<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DealsPipeline from '@registry/vue/deals-pipeline.vue'
import { useLog } from '../../components/vue/log'
import { deals } from '../items'

const log = useLog()

</script>

<template>
  <DealsPipeline :heading="'Pipeline'" :subheading="'Every open and won deal this quarter.'" :deals="deals" @filter="(e) => log(`Owner: ${e.owner}`)" />
</template>
