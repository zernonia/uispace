<script lang="ts">
  // Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // A row for the buttons under the message. Its children are the row.
  import type { Snippet } from 'svelte'
  import { getPromptInputContext } from './prompt-input-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getPromptInputContext('Toolbar')
</script>

<div data-slot="prompt-input-bar">{@render children?.()}</div>
