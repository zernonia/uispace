// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A row for the buttons under the message. Its children are the row.
import type { JSX } from '@solidjs/web'
import { usePromptInputContext } from './prompt-input-context'

export interface PromptInputToolbarProps {

  children?: JSX.Element
}

export function PromptInputToolbar(props: PromptInputToolbarProps) {
  const {  } = usePromptInputContext('Toolbar')

  return (
    <div data-slot="prompt-input-bar">{props.children}</div>
  )
}
