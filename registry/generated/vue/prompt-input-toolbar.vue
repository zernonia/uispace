<script setup lang="ts">
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A row for the buttons under the message. Its children are the row.
import { usePromptInputContext } from './prompt-input-context'

defineSlots<{ default?(props: {  }): unknown }>()

const {  } = usePromptInputContext('Toolbar')
</script>

<template>
  <div data-slot="prompt-input-bar">
    <slot>

    </slot>
  </div>
</template>
