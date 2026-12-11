// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BrowserTabs } from '@registry/solid/browser-tabs'
import { useLog } from '../../components/solid/log'
import { browserTabs, browserTabsMany } from '../items'

export function Example() {
  const log = useLog()
  return (
    <BrowserTabs tabs={browserTabsMany} onSelect={(e) => log(`Switched to ${e.id}`)} />
  )
}
