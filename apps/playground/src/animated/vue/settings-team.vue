<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SettingsTeam from '@registry/vue/settings-team.vue'
import { useLog } from '../../components/vue/log'
import { members } from '../items'

const log = useLog()

</script>

<template>
  <SettingsTeam :heading="'Team'" :subheading="'Invite people and choose what they can do.'" :members="members" :seats="6" :domain="'tally.studio'" @invite="(e) => log(`Invited ${e.emails.length}`)" @remove="(e) => log(`Removed ${e.id}`)" />
</template>
