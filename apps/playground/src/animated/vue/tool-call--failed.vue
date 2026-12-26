<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ToolCall from '@registry/vue/tool-call.vue'
import { useLog } from '../../components/vue/log'
import { toolInput, toolOutput, searchInput } from '../items'

const log = useLog()
const status = ref('failed')
</script>

<template>
  <ToolCall :name="'search_flights'" :status="status" :summary="'Looks up flights and prices.'" :input="searchInput" :output="'The airline did not answer in 30 seconds.'" :duration="30" @approve="(e) => { status = 'running'; log(`Allowed${e.always ? ' from now on' : ' once'}`) }" @deny="(e) => { status = 'denied'; log(`Denied`) }" />
</template>
