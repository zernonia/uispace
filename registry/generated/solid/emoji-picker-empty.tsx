// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Shown when a search finds nothing; its children replace the default message.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useEmojiPickerContext } from './emoji-picker-context'

export interface EmojiPickerEmptyProps {

  children?: JSX.Element
}

export function EmojiPickerEmpty(props: EmojiPickerEmptyProps) {
  const { state } = useEmojiPickerContext('Empty')

  return (
    <Show when={state().none}>
      <p data-slot="emoji-picker-empty">
        {props.children ?? (
          <>
            No emoji for “
            {state().q}
            ”.
          </>
        )}
      </p>
    </Show>
  )
}
