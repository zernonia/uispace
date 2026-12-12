<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AnalyticsMap from '@registry/vue/analytics-map.vue'
import { useLog } from '../../components/vue/log'
import { worldLand, liveVisitors, visitorCountries, visitorDevices, visitorFigures } from '../items'

const log = useLog()

</script>

<template>
  <AnalyticsMap :heading="'Who’s on the site'" :subheading="'Live visitors, where they are and what they use.'" :geo="worldLand" :visitors="liveVisitors" :countries="visitorCountries" :devices="visitorDevices" :figures="visitorFigures" @visit="(e) => log(`Visitor in ${e.id}`)" />
</template>
