// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// Send, or Stop while `loading`.
import type { JSX } from '@solidjs/web'
import { usePromptInputContext } from './prompt-input-context'

export interface PromptInputSubmitProps {
}

export function PromptInputSubmit() {
  const { state } = usePromptInputContext('Submit')

  return (
    <button type="submit" data-slot="prompt-input-send" aria-label={state().loading ? 'Stop' : 'Send'} disabled={!state().loading && !state().canSend}></button>
  )
}
