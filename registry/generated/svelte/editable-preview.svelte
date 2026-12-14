<script lang="ts">
  // Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
  // The text, shown until it is edited; a click edits it. Its children replace the text.
  import type { Snippet } from 'svelte'
  import { getEditableContext } from './editable-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getEditableContext('Preview')
  const controller = context.controller
  let view = $derived(context.state)
</script>

{#if !view.editing}
  <button type="button" data-slot="editable-preview" data-placeholder={view.value ? undefined : ''} onclick={() => controller.edit()}>
    {#if children}
      {@render children()}
    {:else}
      {view.value || view.placeholder}
    {/if}
    <span data-slot="editable-icon" aria-hidden="true"></span>
  </button>
{/if}
