<script setup lang="ts">
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that saves, shown while editing.
import { useEditableContext } from './editable-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useEditableContext('Submit')
</script>

<template>
  <button v-if="state.editing" type="button" data-slot="editable-submit" @click="controller.submit()">
    <slot>
      Save
    </slot>
  </button>
</template>
