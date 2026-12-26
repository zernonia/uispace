<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ToolCall from '@registry/vue/tool-call.vue'
import { useLog } from '../../components/vue/log'
import { toolInput, toolOutput } from '../items'

const log = useLog()
const status = ref('approval')
</script>

<template>
  <div data-slot="stack">
    <ToolCall :name="'delete_branch'" :status="status" :summary="'Deletes a branch on GitHub. This can’t be undone.'" :input="({ branch: 'feature/old-login', commits: 3 })" :output="toolOutput" :duration="1.8" :allow-always="false" @approve="(e) => { status = 'running'; log(`Allowed${e.always ? ' from now on' : ' once'}`) }" @deny="(e) => { status = 'denied'; log(`Denied`) }" />
    <div data-slot="controls"><button type="button" @click="status = 'done'">Finish the run</button><button type="button" @click="status = 'approval'">Ask again</button></div>
  </div>
</template>
