// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The context EmojiPickerRoot shares with its parts.
import { inject, provide, type InjectionKey, type ShallowRef } from 'vue'
import type { createEmojiPicker } from '@uispace/core/emoji-picker'

type Controller = ReturnType<typeof createEmojiPicker>
type State = ReturnType<Controller['getState']>

export interface EmojiPickerContextValue {
  controller: Controller
  state: Readonly<ShallowRef<State>>
}

const key: InjectionKey<EmojiPickerContextValue> = Symbol('EmojiPicker')

export const provideEmojiPickerContext = (value: EmojiPickerContextValue) => provide(key, value)

export function useEmojiPickerContext(part: string): EmojiPickerContextValue {
  const value = inject(key, null)
  if (!value) throw new Error(`<EmojiPicker${part}> must be inside <EmojiPickerRoot>`)
  return value
}
