<script setup lang="ts">
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that starts editing, shown while not editing. Its children are its label.
import { useEditableContext } from './editable-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useEditableContext('Edit')
</script>

<template>
  <button v-if="!state.editing" type="button" data-slot="editable-edit" @click="controller.edit()">
    <slot>
      Edit
    </slot>
  </button>
</template>
