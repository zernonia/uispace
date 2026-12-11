<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Editable from '@registry/vue/editable.vue'
import { useLog } from '../../components/vue/log'
import { editableLong } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-field">
    <small class="scene-eyebrow">Project name</small>
    <Editable :value="editableLong" @value-change="(e) => log(`Renamed to “${e.value}”`)" />
    <p class="scene-hint">Click to rename · Enter saves · Esc cancels</p>
  </div>
</template>
