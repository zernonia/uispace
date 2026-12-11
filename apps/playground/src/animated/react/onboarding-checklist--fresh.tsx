/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { OnboardingChecklist } from '@registry/react/onboarding-checklist'
import { useLog } from '../../components/react/log'
import { onboarding, onboardingFresh } from '../items'

export function Example() {
  const log = useLog()
  return (
    <OnboardingChecklist tasks={onboardingFresh} heading={'Welcome aboard'} onComplete={(e) => log(`Completed ${e.id}`)} />
  )
}
