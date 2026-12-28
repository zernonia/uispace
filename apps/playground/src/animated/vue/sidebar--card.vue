<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Sidebar from '@registry/vue/sidebar.vue'
import { useLog } from '../../components/vue/log'
import { appGroups, appSpaces, appUser } from '../items'

const log = useLog()
const page = ref('Inbox')
</script>

<template>
  <Sidebar :groups="appGroups" :value="page" :workspaces="appSpaces" @value-change="(e) => { page = e.value; log(`Opened ${e.value}`) }" @workspace-change="(e) => log(`Moved to ${e.value}`)" @action="(e) => log(`Chose ${e.value}`)" />
</template>
