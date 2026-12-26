'use client'
// Generated from registry/login-card/login-card.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign in with email and password (with a show / hide toggle) or another provider; it shakes when the details are wrong.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createLoginCard } from '@uispace/core/blocks/login-card'

export interface LoginCardProps {
  heading?: string
  subtitle?: string
  providers?: string[]
  error?: string
  loading?: boolean
  onLogin?: (event: { email: string; password: string }) => void
  onProvider?: (event: { provider: string }) => void
  onLink?: (event: { link: 'forgot' | 'signup' }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function LoginCard(props: LoginCardProps) {
  const [controller] = useState(() => createLoginCard({ heading: props.heading, subtitle: props.subtitle, providers: props.providers, error: props.error, loading: props.loading }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['form']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onLogin: props.onLogin, onProvider: props.onProvider, onLink: props.onLink })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setProviders(props.providers), [controller, props.providers])
  useEffect(() => controller.setError(props.error), [controller, props.error])
  useEffect(() => controller.setLoading(props.loading), [controller, props.loading])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'login-card', controller: controller, agent: {'actions':{'toggleReveal':'Show or hide the password.','link':'Follow a link: pass \'forgot\' or \'signup\'.','provider':'Sign in with another provider: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <form data-slot="login-card" data-block="" noValidate data-us="" ref={root} className={props.className}>
      <span data-slot="login-card-logo" aria-hidden="true"></span>
      <h2>{state.heading}</h2>
      <p data-slot="login-card-subtitle">{state.subtitle}</p>
      {state.providers.length > 0 ? (
        <div data-slot="login-card-providers">
          {state.providers.map((p) => (
            <button key={p.id} type="button" data-slot="button" data-variant="outline" onClick={() => controller.provider(p.id)}>{'Continue with '}{p.label}</button>
          ))}
        </div>
      ) : null}
      {state.providers.length > 0 ? (
        <p data-slot="login-card-or"><span>or</span></p>
      ) : null}
      <label data-slot="contact-form-field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" data-slot="input" />
      </label>
      <div data-slot="contact-form-field">
        <span data-slot="login-card-label">
          <label htmlFor="login-card-password">Password</label>
          <button type="button" data-slot="login-card-link" onClick={() => controller.link('forgot')}>Forgot?</button>
        </span>
        <span data-slot="login-card-password">
          <input id="login-card-password" name="password" autoComplete="current-password" data-slot="input" type={state.reveal ? 'text' : 'password'} />
          <button type="button" data-slot="login-card-reveal" aria-label={state.reveal ? 'Hide password' : 'Show password'} aria-pressed={state.reveal ? 'true' : 'false'} onClick={() => controller.toggleReveal()}></button>
        </span>
      </div>
      <p data-slot="login-card-error" aria-live="polite">{state.error}</p>
      <button type="submit" data-slot="button" data-variant="solid" disabled={state.loading}>{state.loading ? 'Signing in…' : 'Sign in'}</button>
      <p data-slot="login-card-foot">
        {'No account? '}
        <button type="button" data-slot="login-card-link" onClick={() => controller.link('signup')}>Create one</button>
      </p>
    </form>
  )
}
