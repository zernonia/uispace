<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import { PromptInputToolbar, PromptInputModelSelect, PromptInputAttachments, PromptInputTextarea, PromptInputAttach, PromptInputSubmit, PromptInputRoot } from '@registry/svelte/prompt-input-parts'
  import { useLog } from '../../components/svelte/log'
  import { promptModels } from '../items'

  const log = useLog()
</script>

<PromptInputRoot models={promptModels} onsend={(e) => log(`Sent “${e.text}” to ${e.model}`)} onstop={(e) => log('Stopped')}>
  <PromptInputToolbar>
    <PromptInputModelSelect />
  </PromptInputToolbar>
  <PromptInputAttachments />
  <PromptInputTextarea />
  <PromptInputToolbar>
    <PromptInputAttach />
    <PromptInputSubmit />
  </PromptInputToolbar>
</PromptInputRoot>
