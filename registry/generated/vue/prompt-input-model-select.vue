<script setup lang="ts">
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The model picker, when `models` are given.
import { usePromptInputContext } from './prompt-input-context'

const { state } = usePromptInputContext('ModelSelect')
</script>

<template>
  <select v-if="state.models.length > 0" data-slot="prompt-input-model" aria-label="Model">
    <option v-for="m in state.models" :key="m.id" :value="m.id">{{ m.label }}</option>
  </select>
</template>
