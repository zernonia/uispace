<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ToggleGroup from '@registry/vue/toggle-group.vue'
import { useLog } from '../../components/vue/log'
import { alignOptions } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-editor">
    <p class="scene-text">The quick brown fox jumps over the lazy dog, then files a bug about the dog.</p>
    <ToggleGroup :items="alignOptions" :value="['center']" @value-change="(e) => log(`Aligned ${e.value.join(', ')}`)" />
  </div>
</template>
