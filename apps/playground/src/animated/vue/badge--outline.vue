<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Badge from '@registry/vue/badge.vue'
import { cycle, badgeVariants } from '../items'

const variant = ref('outline')
</script>

<template>
  <Badge :variant="variant"><span>Beta</span></Badge>
</template>
