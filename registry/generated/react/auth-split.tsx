'use client'
// Generated from registry/auth-split/auth-split.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign in, create an account or reset a password on one page, the form changing in place beside the product and a customer’s words.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createAuthSplit, type AppScreen } from '@uispace/core/blocks/auth-split'

export interface AuthSplitProps {
  brand: string
  mode?: 'signin' | 'signup' | 'reset'
  signinTitle?: string
  signupTitle?: string
  signupText?: string
  resetTitle?: string
  providers?: string[]
  app: AppScreen
  quote?: string
  author?: string
  byline?: string
  avatar?: string
  loading?: boolean
  error?: string
  onAuthenticate?: (event: { mode: 'signin' | 'signup' | 'reset'; email: string; password: string; name: string }) => void
  onProvider?: (event: { provider: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function AuthSplit(props: AuthSplitProps) {
  const [controller] = useState(() => createAuthSplit({ brand: props.brand, mode: props.mode, signinTitle: props.signinTitle, signupTitle: props.signupTitle, signupText: props.signupText, resetTitle: props.resetTitle, providers: props.providers, app: props.app, quote: props.quote, author: props.author, byline: props.byline, avatar: props.avatar, loading: props.loading, error: props.error }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAuthenticate: props.onAuthenticate, onProvider: props.onProvider })
  })
  useEffect(() => controller.setBrand(props.brand), [controller, props.brand])
  useEffect(() => controller.setMode(props.mode), [controller, props.mode])
  useEffect(() => controller.setSigninTitle(props.signinTitle), [controller, props.signinTitle])
  useEffect(() => controller.setSignupTitle(props.signupTitle), [controller, props.signupTitle])
  useEffect(() => controller.setSignupText(props.signupText), [controller, props.signupText])
  useEffect(() => controller.setResetTitle(props.resetTitle), [controller, props.resetTitle])
  useEffect(() => controller.setProviders(props.providers), [controller, props.providers])
  useEffect(() => controller.setApp(props.app), [controller, props.app])
  useEffect(() => controller.setQuote(props.quote), [controller, props.quote])
  useEffect(() => controller.setAuthor(props.author), [controller, props.author])
  useEffect(() => controller.setByline(props.byline), [controller, props.byline])
  useEffect(() => controller.setAvatar(props.avatar), [controller, props.avatar])
  useEffect(() => controller.setLoading(props.loading), [controller, props.loading])
  useEffect(() => controller.setError(props.error), [controller, props.error])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'auth-split', controller: controller, agent: {'actions':{'go':'Show another form: pass \'signin\', \'signup\' or \'reset\'.','provider':'Continue with a provider: pass its name.','toggleReveal':'Show or hide the password.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="auth-split" data-block="" data-us="" ref={root} className={props.className}>
      <div data-slot="auth-split-layout">
        <div data-slot="auth-split-main">
          <p data-slot="auth-split-brand"><i aria-hidden="true">{state.mark}</i>{state.brand}</p>
          <form data-slot="auth-split-form" noValidate>
            <h1>{state.title}</h1>
            {state.text ? (
              <p data-slot="auth-split-text">{state.text}</p>
            ) : null}
            {state.hasProviders ? (
              <div data-slot="auth-split-providers">
                {state.providers.map((p) => (
                  <button key={p.id} type="button" data-slot="button" data-variant="outline" onClick={() => controller.provider(p.id)}>{'Continue with '}{p.label}</button>
                ))}
              </div>
            ) : null}
            {state.hasProviders ? (
              <p data-slot="login-card-or"><span>or</span></p>
            ) : null}
            {state.up ? (
              <label data-slot="contact-form-field">
                <span>Your name</span>
                <input name="name" type="text" autoComplete="name" data-slot="input" />
              </label>
            ) : null}
            <label data-slot="contact-form-field">
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" data-slot="input" />
            </label>
            {!state.reset ? (
              <div data-slot="contact-form-field">
                <span data-slot="login-card-label">
                  <label htmlFor="auth-split-password">Password</label>
                  {!state.up ? (
                    <button type="button" data-slot="login-card-link" onClick={() => controller.go('reset')}>Forgot it?</button>
                  ) : null}
                </span>
                <span data-slot="login-card-password">
                  <input id="auth-split-password" name="password" data-slot="input" type={state.passwordKind} autoComplete={state.passwordFill} />
                  <button type="button" data-slot="login-card-reveal" aria-label={state.reveal ? 'Hide password' : 'Show password'} aria-pressed={state.reveal ? 'true' : 'false'} onClick={() => controller.toggleReveal()}></button>
                </span>
              </div>
            ) : null}
            <p data-slot="auth-split-error" aria-live="polite">{state.error}</p>
            <button type="submit" data-slot="button" data-variant="solid" data-size="lg" disabled={state.loading}>{state.submit}</button>
            <p data-slot="auth-split-sent" role="status">{state.sent}</p>
          </form>
          <p data-slot="auth-split-other">
            {state.ask}
            {' '}
            <button type="button" data-slot="login-card-link" onClick={() => controller.swap()}>{state.other}</button>
          </p>
        </div>
        <aside data-slot="auth-split-side">
          {state.quote ? (
            <figure>
              <blockquote>{state.quote}</blockquote>
              <figcaption>
                {state.avatar ? (
                  <img alt="" draggable="false" decoding="async" src={state.avatar} />
                ) : null}
                <span><b>{state.author}</b><small>{state.byline}</small></span>
              </figcaption>
            </figure>
          ) : null}
          <div data-slot="auth-split-app">
            <div data-slot="app-window" aria-hidden="true">
              <div data-slot="app-chrome">
                <i></i>
                <i></i>
                <i></i>
                {state.app.url ? (
                  <span data-slot="app-url">{state.app.url}</span>
                ) : null}
              </div>
              <div data-slot="app-body">
                <div data-slot="app-side">
                  <div data-slot="app-brand"><b>{state.app.mark}</b><span>{state.app.name}</span></div>
                  {state.app.nav.map((nv) => (
                    <span key={nv.id} data-slot="app-nav" data-active={nv.active ? '' : undefined}>{nv.label}</span>
                  ))}
                </div>
                <div data-slot="app-main">
                  <div data-slot="app-head">
                    <strong>{state.app.heading}</strong>
                    {state.app.action ? (
                      <span data-slot="app-action">{state.app.action}</span>
                    ) : null}
                  </div>
                  {state.app.hasStats ? (
                    <div data-slot="app-stats">
                      {state.app.stats.map((st) => (
                        <div key={st.id} data-slot="app-stat" style={{ '--i': st.index } as CSSProperties}>
                          <small>{st.label}</small>
                          <b>{st.value}</b>
                          {st.delta ? (
                            <em>{st.delta}</em>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ) : null}
                  <div data-slot="app-table">
                    <div data-slot="app-row" data-head="">
                      {state.app.columns.map((co) => (
                        <span key={co.id}>{co.label}</span>
                      ))}
                    </div>
                    {state.app.rows.map((rw) => (
                      <div key={rw.id} data-slot="app-row" style={{ '--i': rw.index } as CSSProperties}>
                        <span data-slot="app-lead"><i>{rw.avatar}</i>{rw.lead}</span>
                        {rw.cells.map((ce) => (
                          <span key={ce.id}>{ce.text}</span>
                        ))}
                        {rw.status ? (
                          <span>
                            <em data-slot="app-status" data-tone={rw.tone}>{rw.status}</em>
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
