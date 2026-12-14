<script lang="ts">
  // Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
  // A button that puts the text back, shown while editing.
  import type { Snippet } from 'svelte'
  import { getEditableContext } from './editable-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getEditableContext('Cancel')
  const controller = context.controller
  let view = $derived(context.state)
</script>

{#if view.editing}
  <button type="button" data-slot="editable-cancel" onclick={() => controller.cancel()}>
    {#if children}
      {@render children()}
    {:else}
      Cancel
    {/if}
  </button>
{/if}
