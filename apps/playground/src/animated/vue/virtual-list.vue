<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import VirtualList from '@registry/vue/virtual-list.vue'
import { harbourLog } from '../items'

const place = ref('')
</script>

<template>
  <div data-slot="stack">
    <VirtualList :items="harbourLog" :show="place" :label="'Harbour log, ten thousand entries'" />
    <div data-slot="controls"><button type="button" @click="place = 'log-0'">First</button><button type="button" @click="place = 'log-4999'">Entry 5,000</button><button type="button" @click="place = 'log-9999'">Last</button></div>
  </div>
</template>
