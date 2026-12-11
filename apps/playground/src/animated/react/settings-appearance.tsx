/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SettingsAppearance } from '@registry/react/settings-appearance'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <SettingsAppearance heading={'Appearance'} subheading={'Pick a mode and an accent; the preview follows.'} onChange={(e) => log(`${e.dark ? "Dark" : "Light"}, ${e.accent}`)} />
  )
}
