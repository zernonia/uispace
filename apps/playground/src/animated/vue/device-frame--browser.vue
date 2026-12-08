<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import DeviceFrame from '@registry/vue/device-frame.vue'

const device = ref('browser')
</script>

<template>
  <div data-slot="stack">
    <DeviceFrame :device="device" :url="'acme.app/dashboard'"><div class="device-demo"><small>9:41</small><strong>Good morning</strong><span>3 tasks today</span><i></i><i></i><i></i></div></DeviceFrame>
    <div data-slot="controls"><button type="button" @click="device = 'iphone'">iPhone</button><button type="button" @click="device = 'android'">Android</button><button type="button" @click="device = 'browser'">Browser</button></div>
  </div>
</template>
