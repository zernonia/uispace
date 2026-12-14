<script lang="ts">
  // Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
  // Shown when a search finds nothing; its children replace the default message.
  import type { Snippet } from 'svelte'
  import { getEmojiPickerContext } from './emoji-picker-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getEmojiPickerContext('Empty')
  let view = $derived(context.state)
</script>

{#if view.none}
  <p data-slot="emoji-picker-empty">
    {#if children}
      {@render children()}
    {:else}
      No emoji for “
      {view.q}
      ”.
    {/if}
  </p>
{/if}
