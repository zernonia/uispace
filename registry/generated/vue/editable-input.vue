<script setup lang="ts">
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The field, while editing: Enter or leaving saves, Escape cancels.
import { useEditableContext } from './editable-context'

const { state } = useEditableContext('Input')
</script>

<template>
  <input v-if="state.editing" data-slot="editable-input" :aria-label="state.placeholder" />
</template>
