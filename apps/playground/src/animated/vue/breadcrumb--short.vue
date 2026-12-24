<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Breadcrumb from '@registry/vue/breadcrumb.vue'
import { crumbs } from '../items'


</script>

<template>
  <div class="demo-scene scene-page">
    <Breadcrumb :items="crumbs" :max="2" />
    <img class="scene-wide" alt="" src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><b class="scene-title">Kyoto</b><p class="scene-text">Temples, tea houses and the best maples in Japan.</p>
  </div>
</template>
