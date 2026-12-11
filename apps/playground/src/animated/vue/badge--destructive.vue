<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Badge from '@registry/vue/badge.vue'
import { cycle, badgeVariants } from '../items'

const variant = ref('destructive')
</script>

<template>
  <div class="demo-scene scene-badge">
    <div class="scene-head"><b>v2.4 · Twenty new blocks</b><small>Released today by Ava Lim</small></div>
    <Badge :variant="variant"><span>Overdue</span></Badge>
    <p class="scene-text">Pricing sliders, cookie notices and sign-up steps, all in six frameworks.</p>
  </div>
</template>
