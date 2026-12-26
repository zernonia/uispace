// Generated from registry/auth-split/auth-split.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign in, create an account or reset a password on one page, the form changing in place beside the product and a customer’s words.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function AuthSplit(props: AuthSplitProps) {
  const controller = createAuthSplit({
    brand: props.brand,
    mode: props.mode,
    signinTitle: props.signinTitle,
    signupTitle: props.signupTitle,
    signupText: props.signupText,
    resetTitle: props.resetTitle,
    providers: props.providers,
    app: props.app,
    quote: props.quote,
    author: props.author,
    byline: props.byline,
    avatar: props.avatar,
    loading: props.loading,
    error: props.error,
    onAuthenticate: (event) => props.onAuthenticate?.(event),
    onProvider: (event) => props.onProvider?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.brand, (value) => controller.setBrand(value))
  createEffect(() => props.mode, (value) => controller.setMode(value))
  createEffect(() => props.signinTitle, (value) => controller.setSigninTitle(value))
  createEffect(() => props.signupTitle, (value) => controller.setSignupTitle(value))
  createEffect(() => props.signupText, (value) => controller.setSignupText(value))
  createEffect(() => props.resetTitle, (value) => controller.setResetTitle(value))
  createEffect(() => props.providers, (value) => controller.setProviders(value))
  createEffect(() => props.app, (value) => controller.setApp(value))
  createEffect(() => props.quote, (value) => controller.setQuote(value))
  createEffect(() => props.author, (value) => controller.setAuthor(value))
  createEffect(() => props.byline, (value) => controller.setByline(value))
  createEffect(() => props.avatar, (value) => controller.setAvatar(value))
  createEffect(() => props.loading, (value) => controller.setLoading(value))
  createEffect(() => props.error, (value) => controller.setError(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'auth-split', controller: controller, agent: {'actions':{'go':'Show another form: pass \'signin\', \'signup\' or \'reset\'.','provider':'Continue with a provider: pass its name.','toggleReveal':'Show or hide the password.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="auth-split" data-block="" data-us="" ref={root} class={props.class}>
      <div data-slot="auth-split-layout">
        <div data-slot="auth-split-main">
          <p data-slot="auth-split-brand"><i aria-hidden="true">{state().mark}</i>{state().brand}</p>
          <form data-slot="auth-split-form" novalidate="">
            <h1>{state().title}</h1>
            <Show when={state().text}>
              <p data-slot="auth-split-text">{state().text}</p>
            </Show>
            <Show when={state().hasProviders}>
              <div data-slot="auth-split-providers">
                <For each={state().providers} keyed={(p: any) => p.id}>
                  {(p$: () => any) => (
                    <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.provider(p$().id)}>{'Continue with '}{p$().label}</button>
                  )}
                </For>
              </div>
            </Show>
            <Show when={state().hasProviders}>
              <p data-slot="login-card-or"><span>or</span></p>
            </Show>
            <Show when={state().up}>
              <label data-slot="contact-form-field">
                <span>Your name</span>
                <input name="name" type="text" autocomplete="name" data-slot="input" />
              </label>
            </Show>
            <label data-slot="contact-form-field">
              <span>Email</span>
              <input name="email" type="email" autocomplete="email" data-slot="input" />
            </label>
            <Show when={!state().reset}>
              <div data-slot="contact-form-field">
                <span data-slot="login-card-label">
                  <label for="auth-split-password">Password</label>
                  <Show when={!state().up}>
                    <button type="button" data-slot="login-card-link" onClick={() => controller.go('reset')}>Forgot it?</button>
                  </Show>
                </span>
                <span data-slot="login-card-password">
                  <input id="auth-split-password" name="password" data-slot="input" type={state().passwordKind} autocomplete={state().passwordFill} />
                  <button type="button" data-slot="login-card-reveal" aria-label={state().reveal ? 'Hide password' : 'Show password'} aria-pressed={state().reveal ? 'true' : 'false'} onClick={() => controller.toggleReveal()}></button>
                </span>
              </div>
            </Show>
            <p data-slot="auth-split-error" aria-live="polite">{state().error}</p>
            <button type="submit" data-slot="button" data-variant="solid" data-size="lg" disabled={state().loading}>{state().submit}</button>
            <p data-slot="auth-split-sent" role="status">{state().sent}</p>
          </form>
          <p data-slot="auth-split-other">
            {state().ask}
            {' '}
            <button type="button" data-slot="login-card-link" onClick={() => controller.swap()}>{state().other}</button>
          </p>
        </div>
        <aside data-slot="auth-split-side">
          <Show when={state().quote}>
            <figure>
              <blockquote>{state().quote}</blockquote>
              <figcaption>
                <Show when={state().avatar}>
                  <img alt="" draggable="false" decoding="async" src={state().avatar} />
                </Show>
                <span><b>{state().author}</b><small>{state().byline}</small></span>
              </figcaption>
            </figure>
          </Show>
          <div data-slot="auth-split-app">
            <div data-slot="app-window" aria-hidden="true">
              <div data-slot="app-chrome">
                <i></i>
                <i></i>
                <i></i>
                <Show when={state().app.url}>
                  <span data-slot="app-url">{state().app.url}</span>
                </Show>
              </div>
              <div data-slot="app-body">
                <div data-slot="app-side">
                  <div data-slot="app-brand"><b>{state().app.mark}</b><span>{state().app.name}</span></div>
                  <For each={state().app.nav} keyed={(nv: any) => nv.id}>
                    {(nv$: () => any) => (
                      <span data-slot="app-nav" data-active={nv$().active ? '' : undefined}>{nv$().label}</span>
                    )}
                  </For>
                </div>
                <div data-slot="app-main">
                  <div data-slot="app-head">
                    <strong>{state().app.heading}</strong>
                    <Show when={state().app.action}>
                      <span data-slot="app-action">{state().app.action}</span>
                    </Show>
                  </div>
                  <Show when={state().app.hasStats}>
                    <div data-slot="app-stats">
                      <For each={state().app.stats} keyed={(st: any) => st.id}>
                        {(st$: () => any) => (
                          <div data-slot="app-stat" style={{ '--i': st$().index }}>
                            <small>{st$().label}</small>
                            <b>{st$().value}</b>
                            <Show when={st$().delta}>
                              <em>{st$().delta}</em>
                            </Show>
                          </div>
                        )}
                      </For>
                    </div>
                  </Show>
                  <div data-slot="app-table">
                    <div data-slot="app-row" data-head="">
                      <For each={state().app.columns} keyed={(co: any) => co.id}>
                        {(co$: () => any) => (
                          <span>{co$().label}</span>
                        )}
                      </For>
                    </div>
                    <For each={state().app.rows} keyed={(rw: any) => rw.id}>
                      {(rw$: () => any) => (
                        <div data-slot="app-row" style={{ '--i': rw$().index }}>
                          <span data-slot="app-lead"><i>{rw$().avatar}</i>{rw$().lead}</span>
                          <For each={rw$().cells} keyed={(ce: any) => ce.id}>
                            {(ce$: () => any) => (
                              <span>{ce$().text}</span>
                            )}
                          </For>
                          <Show when={rw$().status}>
                            <span>
                              <em data-slot="app-status" data-tone={rw$().tone}>{rw$().status}</em>
                            </span>
                          </Show>
                        </div>
                      )}
                    </For>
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
