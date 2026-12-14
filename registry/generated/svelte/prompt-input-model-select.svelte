<script lang="ts">
  // Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // The model picker, when `models` are given.
  import { getPromptInputContext } from './prompt-input-context'

  const context = getPromptInputContext('ModelSelect')
  let view = $derived(context.state)
</script>

{#if view.models.length > 0}
  <select data-slot="prompt-input-model" aria-label="Model">
    {#each view.models as m (m.id)}
      <option value={m.id}>{m.label}</option>
    {/each}
  </select>
{/if}
