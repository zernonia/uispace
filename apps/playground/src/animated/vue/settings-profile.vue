<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SettingsProfile from '@registry/vue/settings-profile.vue'
import { useLog } from '../../components/vue/log'
import { profile } from '../items'

const log = useLog()

</script>

<template>
  <SettingsProfile :profile="profile" @save="(e) => log(`Saved ${e.name}`)" />
</template>
