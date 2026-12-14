<script lang="ts">
  // Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // The message: it grows as you write; Enter sends, Shift+Enter adds a line, pasted files attach.
  import { getPromptInputContext } from './prompt-input-context'

  const context = getPromptInputContext('Textarea')
  let view = $derived(context.state)
</script>

<textarea data-slot="prompt-input-field" aria-label="Message" placeholder={view.placeholder}></textarea>
