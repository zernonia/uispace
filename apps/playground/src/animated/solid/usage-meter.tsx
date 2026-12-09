// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { UsageMeter } from '@registry/solid/usage-meter'
import { useLog } from '../../components/solid/log'
import { usage } from '../items'

export function Example() {
  const log = useLog()
  return (
    <UsageMeter items={usage} plan={'Pro plan'} resets={'Resets in 9 days'} onUpgrade={(e) => log('Upgrade clicked')} />
  )
}
