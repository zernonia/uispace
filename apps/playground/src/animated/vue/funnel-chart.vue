<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import FunnelChart from '@registry/vue/funnel-chart.vue'
import { signupFunnel, shuffleFunnel } from '../items'

const data = ref(signupFunnel)
</script>

<template>
  <div data-slot="stack">
    <FunnelChart :data="data" />
    <div data-slot="controls"><button type="button" @click="data = shuffleFunnel(data)">New data</button></div>
  </div>
</template>
