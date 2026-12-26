// Generated from registry/login-card/login-card.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign in with email and password (with a show / hide toggle) or another provider; it shakes when the details are wrong.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function LoginCard(props: LoginCardProps) {
  const controller = createLoginCard({
    heading: props.heading,
    subtitle: props.subtitle,
    providers: props.providers,
    error: props.error,
    loading: props.loading,
    onLogin: (event) => props.onLogin?.(event),
    onProvider: (event) => props.onProvider?.(event),
    onLink: (event) => props.onLink?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['form']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.providers, (value) => controller.setProviders(value))
  createEffect(() => props.error, (value) => controller.setError(value))
  createEffect(() => props.loading, (value) => controller.setLoading(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'login-card', controller: controller, agent: {'actions':{'toggleReveal':'Show or hide the password.','link':'Follow a link: pass \'forgot\' or \'signup\'.','provider':'Sign in with another provider: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <form data-slot="login-card" data-block="" novalidate="" data-us="" ref={root} class={props.class}>
      <span data-slot="login-card-logo" aria-hidden="true"></span>
      <h2>{state().heading}</h2>
      <p data-slot="login-card-subtitle">{state().subtitle}</p>
      <Show when={state().providers.length > 0}>
        <div data-slot="login-card-providers">
          <For each={state().providers} keyed={(p: any) => p.id}>
            {(p$: () => any) => (
              <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.provider(p$().id)}>{'Continue with '}{p$().label}</button>
            )}
          </For>
        </div>
      </Show>
      <Show when={state().providers.length > 0}>
        <p data-slot="login-card-or"><span>or</span></p>
      </Show>
      <label data-slot="contact-form-field">
        <span>Email</span>
        <input name="email" type="email" autocomplete="email" data-slot="input" />
      </label>
      <div data-slot="contact-form-field">
        <span data-slot="login-card-label">
          <label for="login-card-password">Password</label>
          <button type="button" data-slot="login-card-link" onClick={() => controller.link('forgot')}>Forgot?</button>
        </span>
        <span data-slot="login-card-password">
          <input id="login-card-password" name="password" autocomplete="current-password" data-slot="input" type={state().reveal ? 'text' : 'password'} />
          <button type="button" data-slot="login-card-reveal" aria-label={state().reveal ? 'Hide password' : 'Show password'} aria-pressed={state().reveal ? 'true' : 'false'} onClick={() => controller.toggleReveal()}></button>
        </span>
      </div>
      <p data-slot="login-card-error" aria-live="polite">{state().error}</p>
      <button type="submit" data-slot="button" data-variant="solid" disabled={state().loading}>{state().loading ? 'Signing in…' : 'Sign in'}</button>
      <p data-slot="login-card-foot">
        {'No account? '}
        <button type="button" data-slot="login-card-link" onClick={() => controller.link('signup')}>Create one</button>
      </p>
    </form>
  )
}
