<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PillTabs from '@registry/vue/pill-tabs.vue'
import { useLog } from '../../components/vue/log'
import { tabs } from '../items'

const log = useLog()

</script>

<template>
  <PillTabs :items="tabs.slice(0, 2)" @change="(e) => log(`Showing ${e.item.label}`)" />
</template>
