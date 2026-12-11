<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import RevenueMix from '@registry/vue/revenue-mix.vue'
import { useLog } from '../../components/vue/log'
import { mixViews } from '../items'

const log = useLog()

</script>

<template>
  <RevenueMix :heading="'Where the money comes from'" :subheading="'Switch between products and regions.'" :views="mixViews" @view-change="(e) => log(`View: ${e.view}`)" />
</template>
