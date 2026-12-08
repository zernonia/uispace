<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Sidebar from '@registry/vue/sidebar.vue'
import { useLog } from '../../components/vue/log'
import { sidebarGroups } from '../items'

const log = useLog()

</script>

<template>
  <Sidebar :groups="sidebarGroups" :value="'inbox'" :collapsed="true" @value-change="(e) => log(`Opened ${e.value}`)" />
</template>
