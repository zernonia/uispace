/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SettingsList } from '@registry/react/settings-list'
import { useLog } from '../../components/react/log'
import { settings } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SettingsList groups={settings} onChange={(e) => log(`${e.id} → ${e.value}`)} />
  )
}
