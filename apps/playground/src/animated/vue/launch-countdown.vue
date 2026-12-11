<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import LaunchCountdown from '@registry/vue/launch-countdown.vue'
import { useLog } from '../../components/vue/log'
import { boardPeople } from '../items'

const log = useLog()

</script>

<template>
  <LaunchCountdown :heading="'uiverse 1.0 lands soon'" :subheading="'Be first to know.'" :days="3" :people="boardPeople" :count="1280" @join="(e) => log(`Joined: ${e.email}`)" />
</template>
