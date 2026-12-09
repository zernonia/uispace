<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SettingsNotifications from '@registry/vue/settings-notifications.vue'
import { useLog } from '../../components/vue/log'
import { notifyEvents, notifyValue } from '../items'

const log = useLog()

</script>

<template>
  <SettingsNotifications :events="notifyEvents" :value="notifyValue" @change="(e) => log(`${Object.values(e.value).flat().length} on${e.paused ? ', paused' : ''}`)" />
</template>
