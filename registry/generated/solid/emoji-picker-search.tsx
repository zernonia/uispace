// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The search field: typing filters every category; Down moves into the grid, Enter picks the first match.
import type { JSX } from '@solidjs/web'
import { useEmojiPickerContext } from './emoji-picker-context'

export interface EmojiPickerSearchProps {
}

export function EmojiPickerSearch() {
  const { state } = useEmojiPickerContext('Search')

  return (
    <input type="search" data-slot="emoji-picker-search" autocomplete="off" placeholder={state().placeholder} aria-label={state().placeholder} />
  )
}
