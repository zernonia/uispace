<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import PromptInput from '@registry/vue/prompt-input.vue'
import { useLog } from '../../components/vue/log'
import { promptModels } from '../items'

const log = useLog()
const loading = ref(false)
</script>

<template>
  <div data-slot="stack">
    <PromptInput :models="promptModels" :loading="loading" :placeholder="'Describe the change you want…'" :model="'haiku'" @send="(e) => log(`Sent “${e.text}” to ${e.model}`)" @stop="(e) => log('Stopped')" />
    <div data-slot="controls"><button type="button" @click="loading = !loading">Toggle streaming</button></div>
  </div>
</template>
