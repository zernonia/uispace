<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SankeyChart from '@registry/svelte/sankey-chart.svelte'
  import { useLog } from '../../components/svelte/log'
  import { ticketStops, ticketFlows, ticketWinter, euro, shopStops, shopFlows } from '../items'

  const log = useLog()
  let flows = $state(ticketFlows)
  let season = $state('summer')
</script>

<div class="demo-scene scene-chart scene-chart-wide">
  <div class="scene-chart-head"><span><small>Where a ferry ticket goes</small><b>€24.00</b></span><span class="scene-range">Point at a stop</span></div>
  <div data-slot="stack">
    <SankeyChart stops={shopStops} flows={shopFlows} label={'March'} format={euro} onpick={(e) => log(`${e.stop.label}`)} />
    <div data-slot="controls"><button type="button" onclick={() => (flows = ticketFlows)}>Summer</button><button type="button" onclick={() => (flows = ticketWinter)}>Winter</button></div>
  </div>
</div>
