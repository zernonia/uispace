<script lang="ts">
  // Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
  // A button that starts editing, shown while not editing. Its children are its label.
  import type { Snippet } from 'svelte'
  import { getEditableContext } from './editable-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getEditableContext('Edit')
  const controller = context.controller
  let view = $derived(context.state)
</script>

{#if !view.editing}
  <button type="button" data-slot="editable-edit" onclick={() => controller.edit()}>
    {#if children}
      {@render children()}
    {:else}
      Edit
    {/if}
  </button>
{/if}
