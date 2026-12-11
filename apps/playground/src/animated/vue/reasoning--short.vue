<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Reasoning from '@registry/vue/reasoning.vue'
import { thought, shortThought } from '../items'

const streaming = ref(true)
</script>

<template>
  <div data-slot="stack">
    <Reasoning :text="shortThought" :streaming="streaming" />
    <div data-slot="controls"><button type="button" @click="streaming = !streaming">Toggle streaming</button></div>
  </div>
</template>
