<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Reasoning from '@registry/vue/reasoning.vue'
import { thought, shortThought } from '../items'

const streaming = ref(true)
</script>

<template>
  <div class="demo-scene scene-answer">
    <p class="scene-ask">Why does the motion feel the same everywhere?</p>
    <div data-slot="stack">
      <Reasoning :text="shortThought" :streaming="streaming" />
      <div data-slot="controls"><button type="button" @click="streaming = !streaming">Toggle streaming</button></div>
    </div>
  </div>
</template>
