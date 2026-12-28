<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import FlipCounter from '@registry/vue/flip-counter.vue'
import { newYear } from '../items'

const raised = ref(18460)
</script>

<template>
  <div class="demo-scene scene-flips">
    <span class="scene-who"><b>Until the new year</b><small>By this device’s clock</small></span>
    <FlipCounter :label="'Until the new year'" :to="newYear" />
  </div>
</template>
