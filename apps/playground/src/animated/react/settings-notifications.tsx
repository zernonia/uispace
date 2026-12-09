/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SettingsNotifications } from '@registry/react/settings-notifications'
import { useLog } from '../../components/react/log'
import { notifyEvents, notifyValue } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SettingsNotifications events={notifyEvents} value={notifyValue} onChange={(e) => log(`${Object.values(e.value).flat().length} on${e.paused ? ", paused" : ""}`)} />
  )
}
