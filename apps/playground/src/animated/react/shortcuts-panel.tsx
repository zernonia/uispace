/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ShortcutsPanel } from '@registry/react/shortcuts-panel'
import { useLog } from '../../components/react/log'
import { shortcuts } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ShortcutsPanel heading={'Keyboard shortcuts'} subheading={'Everything without the mouse.'} groups={shortcuts} onPlatformChange={(e) => log(`Platform: ${e.platform}`)} />
  )
}
