/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ShortcutList } from '@registry/react/shortcut-list'
import { shortcuts } from '../items'

export function Example() {
  return (
    <ShortcutList groups={shortcuts.slice(1, 2)} placeholder={'Find an editing shortcut…'} />
  )
}
