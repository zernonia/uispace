// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The context PromptInputRoot shares with its parts.
import { getContext, setContext } from 'svelte'
import type { createPromptInput } from '@uispace/core/prompt-input'

type Controller = ReturnType<typeof createPromptInput>
type State = ReturnType<Controller['getState']>

export interface PromptInputContextValue {
  controller: Controller
  readonly state: State
}

const key = Symbol('PromptInput')

export const setPromptInputContext = (value: PromptInputContextValue) => setContext(key, value)

export function getPromptInputContext(part: string): PromptInputContextValue {
  const value = getContext<PromptInputContextValue | undefined>(key)
  if (!value) throw new Error(`<PromptInput${part}> must be inside <PromptInputRoot>`)
  return value
}
