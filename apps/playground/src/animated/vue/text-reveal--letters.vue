<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import TextReveal from '@registry/vue/text-reveal.vue'
import { lines, nextLine } from '../items'

const line = ref(lines[0])
</script>

<template>
  <div data-slot="stack">
    <TextReveal :text="line" :by="'letter'" />
    <div data-slot="controls"><button type="button" @click="line = nextLine(line)">Next line</button></div>
  </div>
</template>
