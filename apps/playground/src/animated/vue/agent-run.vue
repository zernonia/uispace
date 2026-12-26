<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import AgentRun from '@registry/vue/agent-run.vue'
import { useLog } from '../../components/vue/log'
import { agentFrames, agentQueue } from '../items'

const log = useLog()
const at = ref(2)
const queue = ref(agentQueue)
</script>

<template>
  <div data-slot="stack">
    <AgentRun :steps="agentFrames[at]" :heading="'Ship the pricing page'" :queue="queue" @stop="(e) => log(`Asked to stop`)" @unqueue="(e) => { queue = []; log(`Took ${e.id} out of the queue`) }" />
    <div data-slot="controls"><button type="button" @click="at = at === 5 ? 0 : at + 1">Next step</button></div>
  </div>
</template>
