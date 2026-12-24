<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ToggleGroup from '@registry/vue/toggle-group.vue'
import { useLog } from '../../components/vue/log'
import { alignOptions, styleOptions } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-editor">
    <p class="scene-text">The quick brown fox jumps over the lazy dog, then files a bug about the dog.</p>
    <ToggleGroup :items="styleOptions" :value="['bold', 'italic']" :multiple="true" @value-change="(e) => log(`Style: ${e.value.join(', ')}`)" />
  </div>
</template>
