'use client'
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The context PromptInputRoot shares with its parts.
import { createContext, useContext } from 'react'
import type { createPromptInput } from '@uispace/core/prompt-input'

type Controller = ReturnType<typeof createPromptInput>
type State = ReturnType<Controller['getState']>

export interface PromptInputContextValue {
  controller: Controller
  state: State
}

export const PromptInputContext = /* @__PURE__ */ createContext<PromptInputContextValue | null>(null)

export function usePromptInputContext(part: string): PromptInputContextValue {
  const value = useContext(PromptInputContext)
  if (!value) throw new Error(`<PromptInput${part}> must be inside <PromptInputRoot>`)
  return value
}
