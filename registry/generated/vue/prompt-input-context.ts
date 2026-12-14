// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The context PromptInputRoot shares with its parts.
import { inject, provide, type InjectionKey, type ShallowRef } from 'vue'
import type { createPromptInput } from '@uispace/core/prompt-input'

type Controller = ReturnType<typeof createPromptInput>
type State = ReturnType<Controller['getState']>

export interface PromptInputContextValue {
  controller: Controller
  state: Readonly<ShallowRef<State>>
}

const key: InjectionKey<PromptInputContextValue> = Symbol('PromptInput')

export const providePromptInputContext = (value: PromptInputContextValue) => provide(key, value)

export function usePromptInputContext(part: string): PromptInputContextValue {
  const value = inject(key, null)
  if (!value) throw new Error(`<PromptInput${part}> must be inside <PromptInputRoot>`)
  return value
}
