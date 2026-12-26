// Generated from registry/login-card/login-card.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign in with email and password (with a show / hide toggle) or another provider; it shakes when the details are wrong.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createLoginCard } from '@uispace/core/blocks/login-card'

@Component({
  selector: 'us-login-card',
  host: { style: 'display: contents' },
  template: `
    <form data-slot="login-card" data-block novalidate data-us [attr.class]="hostClass()">
      <span data-slot="login-card-logo" aria-hidden="true"></span>
      <h2>{{ state().heading }}</h2>
      <p data-slot="login-card-subtitle">{{ state().subtitle }}</p>
      @if (state().providers.length > 0) {
        <div data-slot="login-card-providers">
          @for (p of state().providers; track p.id) {
            <button type="button" data-slot="button" data-variant="outline" (click)="controller.provider(p.id)">Continue with {{ p.label }}</button>
          }
        </div>
      }
      @if (state().providers.length > 0) {
        <p data-slot="login-card-or"><span>or</span></p>
      }
      <label data-slot="contact-form-field">
        <span>Email</span>
        <input name="email" type="email" autocomplete="email" data-slot="input" />
      </label>
      <div data-slot="contact-form-field">
        <span data-slot="login-card-label">
          <label for="login-card-password">Password</label>
          <button type="button" data-slot="login-card-link" (click)="controller.link('forgot')">Forgot?</button>
        </span>
        <span data-slot="login-card-password">
          <input id="login-card-password" name="password" autocomplete="current-password" data-slot="input" [attr.type]="state().reveal ? 'text' : 'password'" />
          <button type="button" data-slot="login-card-reveal" [attr.aria-label]="state().reveal ? 'Hide password' : 'Show password'" [attr.aria-pressed]="state().reveal ? 'true' : 'false'" (click)="controller.toggleReveal()"></button>
        </span>
      </div>
      <p data-slot="login-card-error" aria-live="polite">{{ state().error }}</p>
      <button type="submit" data-slot="button" data-variant="solid" [disabled]="state().loading">{{ state().loading ? 'Signing in…' : 'Sign in' }}</button>
      <p data-slot="login-card-foot">
        No account? 
        <button type="button" data-slot="login-card-link" (click)="controller.link('signup')">Create one</button>
      </p>
    </form>
  `,
})
export class LoginCard {
  readonly heading = input<string>()
  readonly subtitle = input<string>()
  readonly providers = input<string[]>()
  readonly error = input<string>()
  readonly loading = input<boolean>()
  readonly login = output<{ email: string; password: string }>()
  readonly provider = output<{ provider: string }>()
  readonly link = output<{ link: 'forgot' | 'signup' }>()
  /** The class on <us-login-card>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLoginCard({
    heading: undefined,
    subtitle: undefined,
    providers: undefined,
    error: undefined,
    loading: undefined,
    onLogin: (event) => this.login.emit(event),
    onProvider: (event) => this.provider.emit(event),
    onLink: (event) => this.link.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setProviders(this.providers()))
    effect(() => this.controller.setError(this.error()))
    effect(() => this.controller.setLoading(this.loading()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="login-card"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'login-card', controller: this.controller, agent: {'actions':{'toggleReveal':'Show or hide the password.','link':'Follow a link: pass \'forgot\' or \'signup\'.','provider':'Sign in with another provider: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
