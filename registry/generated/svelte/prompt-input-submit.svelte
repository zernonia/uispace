<script lang="ts">
  // Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // Send, or Stop while `loading`.
  import { getPromptInputContext } from './prompt-input-context'

  const context = getPromptInputContext('Submit')
  let view = $derived(context.state)
</script>

<button type="submit" data-slot="prompt-input-send" aria-label={view.loading ? 'Stop' : 'Send'} disabled={!view.loading && !view.canSend}></button>
