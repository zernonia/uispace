/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { OnboardingWelcome } from '@registry/react/onboarding-welcome'
import { useLog } from '../../components/react/log'
import { onboardRoles, onboardInterests } from '../items'

export function Example() {
  const log = useLog()
  return (
    <OnboardingWelcome product={'uispace'} hint={'We’ll tune examples and templates to fit.'} interestsQuestion={'What are you building?'} roles={onboardRoles} interests={onboardInterests} onFinish={(e) => log(`${e.role}: ${e.interests.join(", ")}`)} />
  )
}
