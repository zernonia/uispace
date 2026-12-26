// Generated from registry/signup-steps/signup-steps.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign-up in three steps (account, profile, plan): each checks its fields, the panels slide the way you are going and the bar fills to match.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSignupSteps, type SignupPlan, type SignupDone } from '@uispace/core/blocks/signup-steps'

@Component({
  selector: 'us-signup-steps',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="signup-steps" data-block data-us [attr.data-direction]="state().direction" [attr.class]="hostClass()">
      <div data-slot="signup-steps-card">
        <h2>{{ state().title }}</h2>
        <ol data-slot="signup-steps-progress">
          @for (st of state().steps; track st.id) {
            <li [attr.data-current]="st.current ? '' : undefined" [attr.data-done]="st.done ? '' : undefined" [attr.aria-current]="st.current ? 'step' : undefined"><span aria-hidden="true">{{ st.n }}</span>{{ st.label }}</li>
          }
        </ol>
        <div data-slot="signup-steps-bar" aria-hidden="true" [style.--fill]="state().fill"></div>
        <p data-slot="sr-only" role="status">{{ state().stepText }}</p>
        @if (!state().done) {
          <form data-slot="signup-steps-form" novalidate>
            <fieldset data-slot="signup-steps-panel" [attr.data-current]="state().step === 0 ? '' : undefined">
              <legend data-slot="sr-only">Account</legend>
              <label data-slot="signup-steps-field">
                <span>Email</span>
                <input type="email" name="email" autocomplete="email" placeholder="you@company.com" />
              </label>
              <label data-slot="signup-steps-field">
                <span>Password</span>
                <input type="password" name="password" autocomplete="new-password" />
                <small>At least 8 characters.</small>
              </label>
            </fieldset>
            <fieldset data-slot="signup-steps-panel" [attr.data-current]="state().step === 1 ? '' : undefined">
              <legend data-slot="sr-only">Profile</legend>
              <label data-slot="signup-steps-field">
                <span>Full name</span>
                <input type="text" name="name" autocomplete="name" />
              </label>
              <fieldset data-slot="signup-steps-choices">
                <legend>What do you do?</legend>
                @for (r of state().roles; track r.id) {
                  <label data-slot="signup-steps-chip">
                    <input type="radio" name="role" [attr.value]="r.id" />
                    <span>{{ r.label }}</span>
                  </label>
                }
              </fieldset>
            </fieldset>
            <fieldset data-slot="signup-steps-panel" [attr.data-current]="state().step === 2 ? '' : undefined">
              <legend data-slot="sr-only">Plan</legend>
              <div data-slot="signup-steps-plans">
                @for (p of state().plans; track p.id) {
                  <label data-slot="signup-steps-plan">
                    <input type="radio" name="plan" [attr.value]="p.id" />
                    <span><strong>{{ p.name }}</strong><span>{{ p.text }}</span></span>
                    <b>{{ p.price }}</b>
                  </label>
                }
              </div>
            </fieldset>
            <p data-slot="signup-steps-error" aria-live="polite">{{ state().error }}</p>
            <div data-slot="signup-steps-actions">
              @if (state().step > 0) {
                <button type="button" data-slot="button" data-variant="ghost" (click)="controller.back()">Back</button>
              }
              <button type="submit" data-slot="button" data-variant="solid">{{ state().last ? 'Create account' : 'Continue' }}</button>
            </div>
          </form>
        } @else {
          <div data-slot="signup-steps-done" role="status">
            <span data-slot="signup-steps-check" aria-hidden="true"></span>
            <h3>Welcome, {{ state().name }}</h3>
            <p>
              Your account is ready. We sent a link to confirm your email.
            </p>
          </div>
        }
      </div>
    </section>
  `,
})
export class SignupSteps {
  readonly title = input.required<string>()
  readonly roles = input.required<string[]>()
  readonly plans = input.required<SignupPlan[]>()
  readonly complete = output<SignupDone>()
  /** The class on <us-signup-steps>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSignupSteps({
    title: undefined as unknown as string,
    roles: [] as string[],
    plans: [] as SignupPlan[],
    onComplete: (event) => this.complete.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setRoles(this.roles()))
    effect(() => this.controller.setPlans(this.plans()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="signup-steps"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'signup-steps', controller: this.controller, agent: {'actions':{'back':'Go back a step.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
