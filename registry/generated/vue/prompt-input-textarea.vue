<script setup lang="ts">
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The message: it grows as you write; Enter sends, Shift+Enter adds a line, pasted files attach.
import { usePromptInputContext } from './prompt-input-context'

const { state } = usePromptInputContext('Textarea')
</script>

<template>
  <textarea data-slot="prompt-input-field" aria-label="Message" :placeholder="state.placeholder"></textarea>
</template>
