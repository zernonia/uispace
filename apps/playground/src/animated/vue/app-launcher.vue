<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AppLauncher from '@registry/vue/app-launcher.vue'
import { useLog } from '../../components/vue/log'
import { apps, actions } from '../items'

const log = useLog()

</script>

<template>
  <AppLauncher :heading="'Your desktop'" :subheading="'Open an app from the dock.'" :apps="apps" :actions="actions" @open="(e) => log(`Opened ${e.id}`)" />
</template>
