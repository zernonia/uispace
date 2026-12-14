<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { EditablePreview, EditableInput, EditableEdit, EditableSubmit, EditableCancel, EditableRoot } from '@registry/vue/editable-parts'
import { useLog } from '../../components/vue/log'

const log = useLog()
</script>

<template>
  <div class="demo-scene scene-field">
    <small class="scene-eyebrow">Project name</small>
    <EditableRoot :value="'Untitled project'" @value-change="(e) => log(`Renamed to “${e.value}”`)">
      <EditablePreview />
      <EditableInput />
      <EditableEdit />
      <EditableSubmit>Save</EditableSubmit>
      <EditableCancel />
    </EditableRoot>
    <p class="scene-hint">Click to rename · Enter saves · Esc cancels</p>
  </div>
</template>
