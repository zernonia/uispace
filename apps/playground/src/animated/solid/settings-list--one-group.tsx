// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SettingsList } from '@registry/solid/settings-list'
import { useLog } from '../../components/solid/log'
import { settings } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SettingsList groups={settings.slice(0, 1)} onChange={(e) => log(`${e.id} → ${e.value}`)} />
  )
}
