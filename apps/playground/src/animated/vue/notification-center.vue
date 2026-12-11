<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import NotificationCenter from '@registry/vue/notification-center.vue'
import { useLog } from '../../components/vue/log'
import { notices, settings } from '../items'

const log = useLog()

</script>

<template>
  <NotificationCenter :heading="'Inbox'" :subheading="'What happened while you were away.'" :items="notices" :groups="settings" @open="(e) => log(`Opened ${e.id}`)" />
</template>
