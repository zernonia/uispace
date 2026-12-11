/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PasswordStrength } from '@registry/react/password-strength'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <PasswordStrength minLength={12} label={'New password'} onScore={(e) => log(e.strong ? 'Strong password' : `Score ${e.score} of 4`)} />
  )
}
