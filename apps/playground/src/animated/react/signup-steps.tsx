/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SignupSteps } from '@registry/react/signup-steps'
import { useLog } from '../../components/react/log'
import { signupRoles, signupPlans } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SignupSteps title={'Create your account'} roles={signupRoles} plans={signupPlans} onComplete={(e) => log(`Welcome ${e.name}, ${e.role}, ${e.plan}`)} />
  )
}
