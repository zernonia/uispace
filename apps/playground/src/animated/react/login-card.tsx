/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { LoginCard } from '@registry/react/login-card'
import { useLog } from '../../components/react/log'
import { loginProviders } from '../items'

export function Example() {
  const log = useLog()
  return (
    <LoginCard providers={loginProviders} onLogin={(e) => log(`Signing in ${e.email}`)} onProvider={(e) => log(`Continue with ${e.provider}`)} />
  )
}
