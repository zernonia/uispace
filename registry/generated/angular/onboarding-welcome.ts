// Generated from registry/onboarding-welcome/onboarding-welcome.spec.mjs: edit the spec, then run `pnpm generate`.
// A three-step welcome: what you do, what you are here for, then a ready screen; steps slide sideways under a progress bar and the end bursts into dots.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createOnboardingWelcome, type Choice } from '@uispace/core/blocks/onboarding-welcome'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-onboarding-welcome',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="onboarding-welcome" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="onboarding-welcome-card" [attr.data-last]="state().last ? '' : undefined">
        <div data-slot="onboarding-welcome-top">
          <span data-slot="onboarding-welcome-progress" role="progressbar" aria-valuemin="1" aria-valuemax="3" aria-label="Progress" [attr.aria-valuenow]="state().step + 1" [style.--pct]="state().pct"></span>
          <small>{{ state().count }}</small>
        </div>
        <div data-slot="onboarding-welcome-viewport">
          <div data-slot="onboarding-welcome-track" [style.--shift]="state().shift">
            <div data-slot="onboarding-welcome-step" [attr.aria-hidden]="state().step !== 0 ? 'true' : undefined">
              <h2>
                @if (state().product) {
                  <span>Welcome to {{ state().product }}. </span>
                }
                {{ state().question }}
              </h2>
              <p>{{ state().hint }}</p>
              <div uiRadioGroup [value]="state().rolePick" data-part="onboarding-welcome-chips" data-variant="chips" aria-label="Role" (valueChange)="controller.role($any($event))">
                @for (r of state().roles; track r.id) {
                  <button uiRadio [value]="r.id" [style.--i]="r.i">
                    @if (r.emoji) {
                      <span aria-hidden="true">{{ r.emoji }}</span>
                    }
                    {{ r.label }}
                  </button>
                }
              </div>
            </div>
            <div data-slot="onboarding-welcome-step" [attr.aria-hidden]="state().step !== 1 ? 'true' : undefined">
              <h2>{{ state().next2 }}</h2>
              <p>Pick as many as you like. <b>{{ state().picked }}</b></p>
              <div data-slot="onboarding-welcome-chips" role="group" aria-label="Interests">
                @for (x of state().interests; track x.id) {
                  <button type="button" role="checkbox" [attr.aria-checked]="x.on ? 'true' : 'false'" (click)="controller.interest(x.id)" [style.--i]="x.i">
                    @if (x.emoji) {
                      <span aria-hidden="true">{{ x.emoji }}</span>
                    }
                    {{ x.label }}
                  </button>
                }
              </div>
            </div>
            <div data-slot="onboarding-welcome-step" data-done [attr.aria-hidden]="state().step !== 2 ? 'true' : undefined">
              <span data-slot="onboarding-welcome-burst" aria-hidden="true">
                @for (d of state().dots; track d.id) {
                  <i [style.--i]="d.i" [style.--hue]="d.hue"></i>
                }
              </span>
              <h2>You’re all set</h2>
              <p>Starting with {{ state().summary }}.</p>
              <button type="button" data-slot="button" data-variant="ghost" data-size="sm" (click)="controller.restart()">Start over</button>
            </div>
          </div>
        </div>
        @if (!state().last) {
          <div data-slot="onboarding-welcome-nav">
            <button type="button" data-slot="button" data-variant="ghost" [disabled]="state().first" (click)="controller.back()">Back</button>
            <button type="button" data-slot="button" data-variant="solid" [disabled]="!state().canNext" (click)="controller.next()">{{ state().next }}</button>
          </div>
        }
      </div>
    </section>
  `,
})
export class OnboardingWelcome {
  readonly product = input<string>()
  readonly question = input<string>()
  readonly hint = input<string>()
  readonly roles = input.required<Choice[]>()
  readonly interestsQuestion = input<string>()
  readonly interests = input.required<Choice[]>()
  readonly finish = output<{ role: string; interests: string[] }>()
  /** The class on <us-onboarding-welcome>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createOnboardingWelcome({
    product: undefined,
    question: undefined,
    hint: undefined,
    roles: [] as Choice[],
    interestsQuestion: undefined,
    interests: [] as Choice[],
    onFinish: (event) => this.finish.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setProduct(this.product()))
    effect(() => this.controller.setQuestion(this.question()))
    effect(() => this.controller.setHint(this.hint()))
    effect(() => this.controller.setRoles(this.roles()))
    effect(() => this.controller.setInterestsQuestion(this.interestsQuestion()))
    effect(() => this.controller.setInterests(this.interests()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="onboarding-welcome"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'onboarding-welcome', controller: this.controller, agent: {'actions':{'role':'Choose what you do: pass the role id.','interest':'Add or remove an interest: pass its id.','next':'Go to the next step.','back':'Go back a step.','restart':'Start the welcome again.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
