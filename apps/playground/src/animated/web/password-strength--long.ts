// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePasswordStrength, type PasswordStrengthElement } from '@registry/web/password-strength'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  definePasswordStrength()

  const el = document.createElement('us-password-strength') as PasswordStrengthElement
  const apply = () => {
    el.minLength = 12
    el.label = 'New password'
  }
  apply()

  el.addEventListener('score', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.strong ? 'Strong password' : `Score ${e.score} of 4`)
  })
  root.append(el)
}
