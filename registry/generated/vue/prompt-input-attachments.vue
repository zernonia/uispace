<script setup lang="ts">
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The attached files, as chips with a remove button; hidden while there are none.
import { usePromptInputContext } from './prompt-input-context'

const { controller, state } = usePromptInputContext('Attachments')
</script>

<template>
  <ul v-if="state.files.length > 0" data-slot="prompt-input-files">
    <li v-for="file in state.files" :key="file.id" data-slot="prompt-input-chip">
      <span>{{ file.name }}</span>
      <button type="button" :aria-label="'Remove ' + file.name" @click="controller.detach(file.id)"></button>
    </li>
  </ul>
</template>
