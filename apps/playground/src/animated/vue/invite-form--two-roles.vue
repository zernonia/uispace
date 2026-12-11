<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import InviteForm from '@registry/vue/invite-form.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <InviteForm :domain="'tally.studio'" :roles="['member', 'viewer']" @invite="(e) => log(`Invited ${e.emails.length} as ${e.role}`)" />
</template>
