<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import StatusPage from '@registry/vue/status-page.vue'
import { useLog } from '../../components/vue/log'
import { statusComponents, incidents } from '../items'

const log = useLog()

</script>

<template>
  <StatusPage :brand="'uispace'" :components="statusComponents" :incidents="incidents" @subscribe="(e) => log('Subscribed')" />
</template>
