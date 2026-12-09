/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SettingsProfile } from '@registry/react/settings-profile'
import { useLog } from '../../components/react/log'
import { profile } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SettingsProfile profile={profile} onSave={(e) => log(`Saved ${e.name}`)} />
  )
}
