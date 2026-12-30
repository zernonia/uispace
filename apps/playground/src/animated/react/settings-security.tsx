/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SettingsSecurity } from '@registry/react/settings-security'
import { useLog } from '../../components/react/log'
import { securityGroups, demoSecret } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SettingsSecurity heading={'Security'} subheading={'Keep the account yours.'} groups={securityGroups} issuer={'uispace'} account={'ada@northwind.io'} secret={demoSecret} onSave={(e) => log(`Saved (score ${e.score})`)} />
  )
}
