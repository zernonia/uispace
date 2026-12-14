<script lang="ts">
  // Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // The attached files, as chips with a remove button; hidden while there are none.
  import { getPromptInputContext } from './prompt-input-context'

  const context = getPromptInputContext('Attachments')
  const controller = context.controller
  let view = $derived(context.state)
</script>

{#if view.files.length > 0}
  <ul data-slot="prompt-input-files">
    {#each view.files as file (file.id)}
      <li data-slot="prompt-input-chip">
        <span>{file.name}</span>
        <button type="button" aria-label={'Remove ' + file.name} onclick={() => controller.detach(file.id)}></button>
      </li>
    {/each}
  </ul>
{/if}
