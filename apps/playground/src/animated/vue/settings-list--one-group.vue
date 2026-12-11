<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SettingsList from '@registry/vue/settings-list.vue'
import { useLog } from '../../components/vue/log'
import { settings } from '../items'

const log = useLog()

</script>

<template>
  <SettingsList :groups="settings.slice(0, 1)" @change="(e) => log(`${e.id} → ${e.value}`)" />
</template>
