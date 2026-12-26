<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import SplitFlap from '@registry/vue/split-flap.vue'
import { boards } from '../items'

const at = ref(0)
</script>

<template>
  <div data-slot="stack">
    <SplitFlap :lines="boards[at]" :label="'Departures'" />
    <div data-slot="controls"><button type="button" @click="at = at === 0 ? 1 : 0">Next departures</button></div>
  </div>
</template>
