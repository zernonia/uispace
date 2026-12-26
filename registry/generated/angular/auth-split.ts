// Generated from registry/auth-split/auth-split.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign in, create an account or reset a password on one page, the form changing in place beside the product and a customer’s words.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createAuthSplit, type AppScreen } from '@uispace/core/blocks/auth-split'

@Component({
  selector: 'us-auth-split',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="auth-split" data-block data-us [attr.class]="hostClass()">
      <div data-slot="auth-split-layout">
        <div data-slot="auth-split-main">
          <p data-slot="auth-split-brand">
            <i aria-hidden="true">{{ state().mark }}</i>
            {{ state().brand }}
          </p>
          <form data-slot="auth-split-form" novalidate>
            <h1>{{ state().title }}</h1>
            @if (state().text) {
              <p data-slot="auth-split-text">{{ state().text }}</p>
            }
            @if (state().hasProviders) {
              <div data-slot="auth-split-providers">
                @for (p of state().providers; track p.id) {
                  <button type="button" data-slot="button" data-variant="outline" (click)="controller.provider(p.id)">Continue with {{ p.label }}</button>
                }
              </div>
            }
            @if (state().hasProviders) {
              <p data-slot="login-card-or"><span>or</span></p>
            }
            @if (state().up) {
              <label data-slot="contact-form-field">
                <span>Your name</span>
                <input name="name" type="text" autocomplete="name" data-slot="input" />
              </label>
            }
            <label data-slot="contact-form-field">
              <span>Email</span>
              <input name="email" type="email" autocomplete="email" data-slot="input" />
            </label>
            @if (!state().reset) {
              <div data-slot="contact-form-field">
                <span data-slot="login-card-label">
                  <label for="auth-split-password">Password</label>
                  @if (!state().up) {
                    <button type="button" data-slot="login-card-link" (click)="controller.go('reset')">Forgot it?</button>
                  }
                </span>
                <span data-slot="login-card-password">
                  <input id="auth-split-password" name="password" data-slot="input" [attr.type]="state().passwordKind" [attr.autocomplete]="state().passwordFill" />
                  <button type="button" data-slot="login-card-reveal" [attr.aria-label]="state().reveal ? 'Hide password' : 'Show password'" [attr.aria-pressed]="state().reveal ? 'true' : 'false'" (click)="controller.toggleReveal()"></button>
                </span>
              </div>
            }
            <p data-slot="auth-split-error" aria-live="polite">{{ state().error }}</p>
            <button type="submit" data-slot="button" data-variant="solid" data-size="lg" [disabled]="state().loading">{{ state().submit }}</button>
            <p data-slot="auth-split-sent" role="status">{{ state().sent }}</p>
          </form>
          <p data-slot="auth-split-other">
            {{ state().ask }}

            <button type="button" data-slot="login-card-link" (click)="controller.swap()">{{ state().other }}</button>
          </p>
        </div>
        <aside data-slot="auth-split-side">
          @if (state().quote) {
            <figure>
              <blockquote>{{ state().quote }}</blockquote>
              <figcaption>
                @if (state().avatar) {
                  <img alt draggable="false" decoding="async" [attr.src]="state().avatar" />
                }
                <span>
                  <b>{{ state().author }}</b>
                  <small>{{ state().byline }}</small>
                </span>
              </figcaption>
            </figure>
          }
          <div data-slot="auth-split-app">
            <div data-slot="app-window" aria-hidden="true">
              <div data-slot="app-chrome">
                <i></i>
                <i></i>
                <i></i>
                @if (state().app.url) {
                  <span data-slot="app-url">{{ state().app.url }}</span>
                }
              </div>
              <div data-slot="app-body">
                <div data-slot="app-side">
                  <div data-slot="app-brand">
                    <b>{{ state().app.mark }}</b>
                    <span>{{ state().app.name }}</span>
                  </div>
                  @for (nv of state().app.nav; track nv.id) {
                    <span data-slot="app-nav" [attr.data-active]="nv.active ? '' : undefined">{{ nv.label }}</span>
                  }
                </div>
                <div data-slot="app-main">
                  <div data-slot="app-head">
                    <strong>{{ state().app.heading }}</strong>
                    @if (state().app.action) {
                      <span data-slot="app-action">{{ state().app.action }}</span>
                    }
                  </div>
                  @if (state().app.hasStats) {
                    <div data-slot="app-stats">
                      @for (st of state().app.stats; track st.id) {
                        <div data-slot="app-stat" [style.--i]="st.index">
                          <small>{{ st.label }}</small>
                          <b>{{ st.value }}</b>
                          @if (st.delta) {
                            <em>{{ st.delta }}</em>
                          }
                        </div>
                      }
                    </div>
                  }
                  <div data-slot="app-table">
                    <div data-slot="app-row" data-head>
                      @for (co of state().app.columns; track co.id) {
                        <span>{{ co.label }}</span>
                      }
                    </div>
                    @for (rw of state().app.rows; track rw.id) {
                      <div data-slot="app-row" [style.--i]="rw.index">
                        <span data-slot="app-lead"><i>{{ rw.avatar }}</i>{{ rw.lead }}</span>
                        @for (ce of rw.cells; track ce.id) {
                          <span>{{ ce.text }}</span>
                        }
                        @if (rw.status) {
                          <span>
                            <em data-slot="app-status" [attr.data-tone]="rw.tone">{{ rw.status }}</em>
                          </span>
                        }
                      </div>
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  `,
})
export class AuthSplit {
  readonly brand = input.required<string>()
  readonly mode = input<'signin' | 'signup' | 'reset'>()
  readonly signinTitle = input<string>()
  readonly signupTitle = input<string>()
  readonly signupText = input<string>()
  readonly resetTitle = input<string>()
  readonly providers = input<string[]>()
  readonly app = input.required<AppScreen>()
  readonly quote = input<string>()
  readonly author = input<string>()
  readonly byline = input<string>()
  readonly avatar = input<string>()
  readonly loading = input<boolean>()
  readonly error = input<string>()
  readonly authenticate = output<{ mode: 'signin' | 'signup' | 'reset'; email: string; password: string; name: string }>()
  readonly provider = output<{ provider: string }>()
  /** The class on <us-auth-split>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAuthSplit({
    brand: undefined as unknown as string,
    mode: undefined,
    signinTitle: undefined,
    signupTitle: undefined,
    signupText: undefined,
    resetTitle: undefined,
    providers: undefined,
    app: undefined as unknown as AppScreen,
    quote: undefined,
    author: undefined,
    byline: undefined,
    avatar: undefined,
    loading: undefined,
    error: undefined,
    onAuthenticate: (event) => this.authenticate.emit(event),
    onProvider: (event) => this.provider.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setBrand(this.brand()))
    effect(() => this.controller.setMode(this.mode()))
    effect(() => this.controller.setSigninTitle(this.signinTitle()))
    effect(() => this.controller.setSignupTitle(this.signupTitle()))
    effect(() => this.controller.setSignupText(this.signupText()))
    effect(() => this.controller.setResetTitle(this.resetTitle()))
    effect(() => this.controller.setProviders(this.providers()))
    effect(() => this.controller.setApp(this.app()))
    effect(() => this.controller.setQuote(this.quote()))
    effect(() => this.controller.setAuthor(this.author()))
    effect(() => this.controller.setByline(this.byline()))
    effect(() => this.controller.setAvatar(this.avatar()))
    effect(() => this.controller.setLoading(this.loading()))
    effect(() => this.controller.setError(this.error()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="auth-split"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'auth-split', controller: this.controller, agent: {'actions':{'go':'Show another form: pass \'signin\', \'signup\' or \'reset\'.','provider':'Continue with a provider: pass its name.','toggleReveal':'Show or hide the password.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
