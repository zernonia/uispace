<script setup lang="ts">
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that puts the text back, shown while editing.
import { useEditableContext } from './editable-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useEditableContext('Cancel')
</script>

<template>
  <button v-if="state.editing" type="button" data-slot="editable-cancel" @click="controller.cancel()">
    <slot>
      Cancel
    </slot>
  </button>
</template>
