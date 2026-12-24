<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Editable from '@registry/vue/editable.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-field">
    <img class="scene-wide" alt="" src="https://images.unsplash.com/photo-1600759487717-62bbb608106e?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><small class="scene-eyebrow">Album name</small>
    <Editable :value="''" :placeholder="'Name this album'" @value-change="(e) => log(`Renamed to “${e.value}”`)" />
    <p class="scene-hint">Click to rename · Enter saves · Esc cancels</p>
  </div>
</template>
