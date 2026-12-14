'use client'
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Shown when a search finds nothing; its children replace the default message.
import { type ReactNode } from 'react'
import { useEmojiPickerContext } from './emoji-picker-context'

export interface EmojiPickerEmptyProps {

  children?: ReactNode
}

export function EmojiPickerEmpty(props: EmojiPickerEmptyProps) {
  const { state } = useEmojiPickerContext('Empty')

  return (
    <>
      {state.none ? (
        <p data-slot="emoji-picker-empty">
          {props.children ?? (
            <>
              No emoji for “
              {state.q}
              ”.
            </>
          )}
        </p>
      ) : null}
    </>
  )
}
