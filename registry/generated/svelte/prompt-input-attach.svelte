<script lang="ts">
  // Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // A button that opens the file chooser.
  import { getPromptInputContext } from './prompt-input-context'

  const context = getPromptInputContext('Attach')
  const controller = context.controller
</script>

<button type="button" data-slot="prompt-input-attach" aria-label="Attach files" onclick={() => controller.browse()}></button>
