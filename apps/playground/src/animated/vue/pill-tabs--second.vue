<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PillTabs from '@registry/vue/pill-tabs.vue'
import { useLog } from '../../components/vue/log'
import { tabs } from '../items'

const log = useLog()

</script>

<template>
  <PillTabs :items="tabs" :value="'settings'" @change="(e) => log(`Showing ${e.item.label}`)" />
</template>
