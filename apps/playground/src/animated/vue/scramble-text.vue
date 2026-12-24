<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ScrambleText from '@registry/vue/scramble-text.vue'
import { lines, nextLine } from '../items'

const line = ref(lines[1])
</script>

<template>
  <div class="demo-scene scene-hero scene-departures">
    <small class="scene-eyebrow">Now boarding</small>
    <div data-slot="stack">
      <ScrambleText :text="line" />
      <div data-slot="controls"><button type="button" @click="line = nextLine(line)">Next line</button></div>
    </div>
  </div>
</template>
