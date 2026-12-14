<script setup lang="ts">
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// Send, or Stop while `loading`.
import { usePromptInputContext } from './prompt-input-context'

const { state } = usePromptInputContext('Submit')
</script>

<template>
  <button type="submit" data-slot="prompt-input-send" :aria-label="state.loading ? 'Stop' : 'Send'" :disabled="!state.loading && !state.canSend"></button>
</template>
