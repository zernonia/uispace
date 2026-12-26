<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import SankeyChart from '@registry/vue/sankey-chart.vue'
import { useLog } from '../../components/vue/log'
import { ticketStops, ticketFlows, ticketWinter, euro, shopStops, shopFlows } from '../items'

const log = useLog()
const flows = ref(ticketFlows)
const season = ref('summer')
</script>

<template>
  <div class="demo-scene scene-chart scene-chart-wide">
    <div class="scene-chart-head"><span><small>Where a ferry ticket goes</small><b>€24.00</b></span><span class="scene-range">Point at a stop</span></div>
    <div data-slot="stack">
      <SankeyChart :stops="shopStops" :flows="shopFlows" :label="'March'" :format="euro" @pick="(e) => log(`${e.stop.label}`)" />
      <div data-slot="controls"><button type="button" @click="flows = ticketFlows">Summer</button><button type="button" @click="flows = ticketWinter">Winter</button></div>
    </div>
  </div>
</template>
