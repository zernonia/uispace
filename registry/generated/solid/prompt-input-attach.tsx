// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that opens the file chooser.
import type { JSX } from '@solidjs/web'
import { usePromptInputContext } from './prompt-input-context'

export interface PromptInputAttachProps {
}

export function PromptInputAttach() {
  const { controller } = usePromptInputContext('Attach')

  return (
    <button type="button" data-slot="prompt-input-attach" aria-label="Attach files" onClick={() => controller.browse()}></button>
  )
}
