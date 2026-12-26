<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import AgentRun from '@registry/vue/agent-run.vue'
import { useLog } from '../../components/vue/log'
import { agentFrames, agentQueue, agentFailed } from '../items'

const log = useLog()
const at = ref(2)
const queue = ref(agentQueue)
</script>

<template>
  <AgentRun :steps="agentFailed" :heading="'Nightly import'" @stop="(e) => log(`Asked to stop`)" @unqueue="(e) => { queue = []; log(`Took ${e.id} out of the queue`) }" />
</template>
