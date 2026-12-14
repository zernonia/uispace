'use client'
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The context EmojiPickerRoot shares with its parts.
import { createContext, useContext } from 'react'
import type { createEmojiPicker } from '@uispace/core/emoji-picker'

type Controller = ReturnType<typeof createEmojiPicker>
type State = ReturnType<Controller['getState']>

export interface EmojiPickerContextValue {
  controller: Controller
  state: State
}

export const EmojiPickerContext = /* @__PURE__ */ createContext<EmojiPickerContextValue | null>(null)

export function useEmojiPickerContext(part: string): EmojiPickerContextValue {
  const value = useContext(EmojiPickerContext)
  if (!value) throw new Error(`<EmojiPicker${part}> must be inside <EmojiPickerRoot>`)
  return value
}
