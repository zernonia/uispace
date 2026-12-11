<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import NotificationList from '@registry/vue/notification-list.vue'
import { useLog } from '../../components/vue/log'
import { notices } from '../items'

const log = useLog()

</script>

<template>
  <NotificationList :items="notices.slice(0, 2)" :heading="'Inbox'" @open="(e) => log(`Opened ${e.id}`)" @dismiss="(e) => log(`Dismissed ${e.id}`)" />
</template>
