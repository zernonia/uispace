// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { OnboardingSetup } from '@registry/solid/onboarding-setup'
import { useLog } from '../../components/solid/log'
import { onboarding } from '../items'

export function Example() {
  const log = useLog()
  return (
    <OnboardingSetup heading={'Welcome aboard'} subheading={'A few steps and you are set.'} tasks={onboarding} onComplete={(e) => log(`${e.done} of ${e.total}`)} />
  )
}
