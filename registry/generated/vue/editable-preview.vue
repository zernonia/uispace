<script setup lang="ts">
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The text, shown until it is edited; a click edits it. Its children replace the text.
import { useEditableContext } from './editable-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useEditableContext('Preview')
</script>

<template>
  <button v-if="!state.editing" type="button" data-slot="editable-preview" :data-placeholder="state.value ? undefined : ''" @click="controller.edit()">
    <slot>
      {{ state.value || state.placeholder }}
    </slot>
    <span data-slot="editable-icon" aria-hidden="true"></span>
  </button>
</template>
