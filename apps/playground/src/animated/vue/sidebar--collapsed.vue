<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Sidebar from '@registry/vue/sidebar.vue'
import { useLog } from '../../components/vue/log'
import { sidebarGroups } from '../items'

const log = useLog()
const page = ref('inbox')
</script>

<template>
  <Sidebar :groups="sidebarGroups" :value="page" :collapsed="true" @value-change="(e) => { page = e.value; log(`Opened ${e.value}`) }" />
</template>
