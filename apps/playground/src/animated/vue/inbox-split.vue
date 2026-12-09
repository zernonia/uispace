<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import InboxSplit from '@registry/vue/inbox-split.vue'
import { useLog } from '../../components/vue/log'
import { mails } from '../items'

const log = useLog()

</script>

<template>
  <InboxSplit :mails="mails" @archive="(e) => log(`Archived ${e.id}`)" @reply="(e) => log(`Reply to ${e.id}`)" />
</template>
