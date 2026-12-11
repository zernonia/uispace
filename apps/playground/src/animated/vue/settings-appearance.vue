<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SettingsAppearance from '@registry/vue/settings-appearance.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <SettingsAppearance :heading="'Appearance'" :subheading="'Pick a mode and an accent; the preview follows.'" @change="(e) => log(`${e.dark ? 'Dark' : 'Light'}, ${e.accent}`)" />
</template>
