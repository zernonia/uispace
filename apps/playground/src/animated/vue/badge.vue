<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Badge from '@registry/vue/badge.vue'
import { cycle, badgeVariants } from '../items'

const variant = ref('solid')
</script>

<template>
  <div data-slot="stack">
    <Badge :variant="variant"><span>New</span></Badge>
    <div data-slot="controls"><button type="button" @click="variant = cycle(badgeVariants, variant)">Next variant</button></div>
  </div>
</template>
