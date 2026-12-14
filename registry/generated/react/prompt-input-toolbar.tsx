'use client'
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A row for the buttons under the message. Its children are the row.
import { type ReactNode } from 'react'
import { usePromptInputContext } from './prompt-input-context'

export interface PromptInputToolbarProps {

  children?: ReactNode
}

export function PromptInputToolbar(props: PromptInputToolbarProps) {
  const {  } = usePromptInputContext('Toolbar')

  return (
    <div data-slot="prompt-input-bar">{props.children}</div>
  )
}
