/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { EmojiPickerSearch, EmojiPickerGrid, EmojiPickerEmpty, EmojiPickerTabs, EmojiPickerRoot } from '@registry/react/emoji-picker-parts'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <EmojiPickerRoot onPick={(e) => log(`Picked ${e.emoji} ${e.name}`)}>
      <EmojiPickerSearch />
      <EmojiPickerGrid>
        <EmojiPickerEmpty>Nothing matches. Try “cat” or “heart”.</EmojiPickerEmpty>
      </EmojiPickerGrid>
      <EmojiPickerTabs />
    </EmojiPickerRoot>
  )
}
