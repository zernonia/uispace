/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BrowserTabs } from '@registry/react/browser-tabs'
import { useLog } from '../../components/react/log'
import { browserTabs } from '../items'

export function Example() {
  const log = useLog()
  return (
    <BrowserTabs tabs={browserTabs.slice(0, 1)} onSelect={(e) => log(`Switched to ${e.id}`)} />
  )
}
