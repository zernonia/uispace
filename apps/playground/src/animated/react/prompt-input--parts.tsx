/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PromptInputToolbar, PromptInputModelSelect, PromptInputAttachments, PromptInputTextarea, PromptInputAttach, PromptInputSubmit, PromptInputRoot } from '@registry/react/prompt-input-parts'
import { useLog } from '../../components/react/log'
import { promptModels } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PromptInputRoot models={promptModels} onSend={(e) => log(`Sent “${e.text}” to ${e.model}`)} onStop={(e) => log('Stopped')}>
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
  )
}
