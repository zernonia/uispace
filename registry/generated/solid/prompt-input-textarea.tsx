// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The message: it grows as you write; Enter sends, Shift+Enter adds a line, pasted files attach.
import type { JSX } from '@solidjs/web'
import { usePromptInputContext } from './prompt-input-context'

export interface PromptInputTextareaProps {
}

export function PromptInputTextarea() {
  const { state } = usePromptInputContext('Textarea')

  return (
    <textarea data-slot="prompt-input-field" aria-label="Message" placeholder={state().placeholder}></textarea>
  )
}
