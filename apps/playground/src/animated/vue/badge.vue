<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Badge from '@registry/vue/badge.vue'
import { cycle, badgeVariants } from '../items'

const variant = ref('solid')
</script>

<template>
  <div class="demo-scene scene-badge">
    <img class="scene-wide" alt="" src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><div class="scene-head"><b>Lofoten in winter</b><small>Added today by Ava Lim</small></div>
    <div data-slot="stack">
      <Badge :variant="variant"><span>New</span></Badge>
      <div data-slot="controls"><button type="button" @click="variant = cycle(badgeVariants, variant)">Next variant</button></div>
    </div>
    <p class="scene-text">Twelve cabins, two ferries and one very good bakery.</p>
  </div>
</template>
