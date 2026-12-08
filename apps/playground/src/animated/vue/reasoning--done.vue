<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Reasoning from '@registry/vue/reasoning.vue'
import { thought } from '../items'

const streaming = ref(false)
</script>

<template>
  <div data-slot="stack">
    <Reasoning :text="thought" :streaming="streaming" :duration="4" />
    <div data-slot="controls"><button type="button" @click="streaming = !streaming">Toggle streaming</button></div>
  </div>
</template>
