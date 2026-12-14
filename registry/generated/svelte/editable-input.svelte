<script lang="ts">
  // Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
  // The field, while editing: Enter or leaving saves, Escape cancels.
  import { getEditableContext } from './editable-context'

  const context = getEditableContext('Input')
  let view = $derived(context.state)
</script>

{#if view.editing}
  <input data-slot="editable-input" aria-label={view.placeholder} />
{/if}
