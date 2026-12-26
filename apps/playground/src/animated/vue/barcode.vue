<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Barcode from '@registry/vue/barcode.vue'

const code = ref('NW-8841-2207-LIS')
</script>

<template>
  <div class="demo-scene scene-parcel">
    <div class="scene-parcel-head"><b>Northwind Freight</b><span>2-day</span></div><div class="scene-parcel-to"><small>Ship to</small><b>Ines Carvalho</b><span>Rua da Rosa 114, 1200-389 Lisbon</span></div>
    <div data-slot="stack">
      <Barcode :value="code" />
      <div data-slot="controls"><button type="button" @click="code = code === 'NW-8841-2207-LIS' ? 'NW-8841-2208-OPO' : 'NW-8841-2207-LIS'">Next parcel</button></div>
    </div>
  </div>
</template>
