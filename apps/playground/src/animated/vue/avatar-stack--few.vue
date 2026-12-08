<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AvatarStack from '@registry/vue/avatar-stack.vue'
import { people } from '../items'


</script>

<template>
  <div class="demo-scene scene-meeting">
    <span class="scene-who"><b>Design review</b><small>Today, 14:00 · Room 3</small></span>
    <AvatarStack :items="people" :max="3" />
    <p class="scene-hint">6 going · 2 maybe</p>
  </div>
</template>
