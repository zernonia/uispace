<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DeployPipeline from '@registry/vue/deploy-pipeline.vue'
import { useLog } from '../../components/vue/log'
import { stages, stagesGreen } from '../items'

const log = useLog()

</script>

<template>
  <DeployPipeline :stages="stagesGreen" @finish="(e) => log(e.ok ? 'Deployed' : `Failed at ${e.stage}`)" />
</template>
