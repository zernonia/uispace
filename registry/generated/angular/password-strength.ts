// Generated from registry/password-strength/password-strength.spec.mjs: edit the spec, then run `pnpm generate`.
// A new-password field scored as it is typed: a four-part meter fills and changes colour, and each rule ticks off once met.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createPasswordStrength } from '@uiverse/core/password-strength'

@Component({
  selector: 'uv-password-strength',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="password-strength" [attr.data-score]="state().score">
      <label data-slot="password-strength-label">
        {{ state().label }}
        <span data-slot="password-strength-field">
          <input data-slot="password-strength-input" autocomplete="new-password" [attr.type]="state().type" />
          <button type="button" data-slot="password-strength-reveal" [attr.aria-label]="state().toggle" [attr.aria-pressed]="state().shown ? 'true' : 'false'" (click)="controller.reveal()"></button>
        </span>
      </label>
      <div data-slot="password-strength-meter" aria-hidden="true">
        @for (s of state().segments; track s.id) {
          <i [attr.data-on]="s.on ? '' : undefined"></i>
        }
      </div>
      <p data-slot="password-strength-word" aria-live="polite">{{ state().word }}</p>
      <ul data-slot="password-strength-rules">
        @for (r of state().rules; track r.id) {
          <li [attr.data-met]="r.met ? '' : undefined" [style.--i]="r.i">{{ r.text }}</li>
        }
      </ul>
    </div>
  `,
})
export class PasswordStrength {
  readonly label = input<string>()
  readonly minLength = input<number>()
  readonly change = output<{ score: number; strong: boolean }>()

  protected readonly controller = createPasswordStrength({
    label: undefined,
    minLength: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setMinLength(this.minLength()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="password-strength"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
