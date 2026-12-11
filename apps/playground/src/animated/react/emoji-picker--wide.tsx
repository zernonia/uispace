/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { EmojiPicker } from '@registry/react/emoji-picker'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <EmojiPicker columns={10} placeholder={'Find a reaction…'} onPick={(e) => log(`Picked ${e.emoji} ${e.name}`)} />
  )
}
