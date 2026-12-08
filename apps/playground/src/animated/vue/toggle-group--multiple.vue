<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ToggleGroup from '@registry/vue/toggle-group.vue'
import { useLog } from '../../components/vue/log'
import { alignOptions } from '../items'

const log = useLog()

</script>

<template>
  <ToggleGroup :items="alignOptions" :multiple="true" @value-change="(e) => log(`Aligned ${e.value.join(', ')}`)" />
</template>
