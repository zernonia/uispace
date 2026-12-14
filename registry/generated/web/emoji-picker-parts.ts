// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// EmojiPicker as parts: one import for the root and every part.
import { EmojiPickerRootElement, defineEmojiPickerRoot } from './emoji-picker-root'
import { EmojiPickerSearchElement, defineEmojiPickerSearch } from './emoji-picker-search'
import { EmojiPickerTabsElement, defineEmojiPickerTabs } from './emoji-picker-tabs'
import { EmojiPickerGridElement, defineEmojiPickerGrid } from './emoji-picker-grid'
import { EmojiPickerEmptyElement, defineEmojiPickerEmpty } from './emoji-picker-empty'
import { EmojiPickerPreviewElement, defineEmojiPickerPreview } from './emoji-picker-preview'

export { EmojiPickerRootElement, defineEmojiPickerRoot, EmojiPickerSearchElement, defineEmojiPickerSearch, EmojiPickerTabsElement, defineEmojiPickerTabs, EmojiPickerGridElement, defineEmojiPickerGrid, EmojiPickerEmptyElement, defineEmojiPickerEmpty, EmojiPickerPreviewElement, defineEmojiPickerPreview }
/** Registers <us-emoji-picker-root> and its parts, the root first. */
export function defineEmojiPickerParts() {
  defineEmojiPickerRoot()
  defineEmojiPickerSearch()
  defineEmojiPickerTabs()
  defineEmojiPickerGrid()
  defineEmojiPickerEmpty()
  defineEmojiPickerPreview()
}
