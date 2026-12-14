<script lang="ts">
  // Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
  // A button that saves, shown while editing.
  import type { Snippet } from 'svelte'
  import { getEditableContext } from './editable-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getEditableContext('Submit')
  const controller = context.controller
  let view = $derived(context.state)
</script>

{#if view.editing}
  <button type="button" data-slot="editable-submit" onclick={() => controller.submit()}>
    {#if children}
      {@render children()}
    {:else}
      Save
    {/if}
  </button>
{/if}
