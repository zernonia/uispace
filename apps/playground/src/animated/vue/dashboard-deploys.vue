<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DashboardDeploys from '@registry/vue/dashboard-deploys.vue'
import { useLog } from '../../components/vue/log'
import { stages, commits, logLines } from '../items'

const log = useLog()

</script>

<template>
  <DashboardDeploys :heading="'Ship it'" :subheading="'Press Deploy: the result joins the log.'" :stages="stages" :commits="commits" :lines="logLines" @finish="(e) => log(e.ok ? 'Deployed' : `Failed at ${e.stage}`)" />
</template>
