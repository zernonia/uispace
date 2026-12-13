/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { OnboardingWelcome } from '@registry/react/onboarding-welcome'
import { useLog } from '../../components/react/log'
import { onboardRoles, onboardInterests } from '../items'

export function Example() {
  const log = useLog()
  return (
    <OnboardingWelcome product={'uispace'} roles={onboardRoles} interests={onboardInterests} onFinish={(e) => log(`${e.role}: ${e.interests.join(", ")}`)} />
  )
}
