<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PromptInputToolbar, PromptInputModelSelect, PromptInputAttachments, PromptInputTextarea, PromptInputAttach, PromptInputSubmit, PromptInputRoot } from '@registry/vue/prompt-input-parts'
import { useLog } from '../../components/vue/log'
import { promptModels } from '../items'

const log = useLog()
</script>

<template>
  <PromptInputRoot :models="promptModels" @send="(e) => log(`Sent “${e.text}” to ${e.model}`)" @stop="(e) => log('Stopped')">
    <PromptInputToolbar>
      <PromptInputModelSelect />
    </PromptInputToolbar>
    <PromptInputAttachments />
    <PromptInputTextarea />
    <PromptInputToolbar>
      <PromptInputAttach />
      <PromptInputSubmit />
    </PromptInputToolbar>
  </PromptInputRoot>
</template>
