/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { UsageMeter } from '@registry/react/usage-meter'
import { useLog } from '../../components/react/log'
import { usage, usageHigh } from '../items'

export function Example() {
  const log = useLog()
  return (
    <UsageMeter items={usageHigh} plan={'Free plan'} resets={'Resets in 2 days'} onUpgrade={(e) => log('Upgrade clicked')} />
  )
}
