// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The context EmojiPickerRoot shares with its parts.
import { getContext, setContext } from 'svelte'
import type { createEmojiPicker } from '@uispace/core/emoji-picker'

type Controller = ReturnType<typeof createEmojiPicker>
type State = ReturnType<Controller['getState']>

export interface EmojiPickerContextValue {
  controller: Controller
  readonly state: State
}

const key = Symbol('EmojiPicker')

export const setEmojiPickerContext = (value: EmojiPickerContextValue) => setContext(key, value)

export function getEmojiPickerContext(part: string): EmojiPickerContextValue {
  const value = getContext<EmojiPickerContextValue | undefined>(key)
  if (!value) throw new Error(`<EmojiPicker${part}> must be inside <EmojiPickerRoot>`)
  return value
}
