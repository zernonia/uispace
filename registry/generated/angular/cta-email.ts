// Generated from registry/cta-email/cta-email.spec.mjs: edit the spec, then run `pnpm generate`.
// A call to action with an email field that checks the address, shakes when it is wrong and turns into a thank-you with a drawn check.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCtaEmail } from '@uispace/core/blocks/cta-email'

@Component({
  selector: 'us-cta-email',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="cta-email" data-block data-us [attr.data-done]="state().done ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="cta-email-panel">
        <h2>{{ state().title }}</h2>
        <p>{{ state().subtitle }}</p>
        @if (!state().done) {
          <form data-slot="cta-email-form" novalidate>
            <input data-slot="cta-email-input" type="email" name="email" autocomplete="email" aria-label="Email address" [attr.placeholder]="state().placeholder" [attr.aria-invalid]="state().error ? 'true' : undefined" />
            <button type="submit" data-slot="button" data-variant="solid">{{ state().button }}</button>
          </form>
        } @else {
          <p data-slot="cta-email-done" role="status">
            <span data-slot="cta-email-check" aria-hidden="true"></span>
            You’re on the list. We sent a confirmation to 
            <b>{{ state().email }}</b>
            .
          </p>
        }
        <p data-slot="cta-email-error" aria-live="polite">{{ state().error }}</p>
      </div>
    </section>
  `,
})
export class CtaEmail {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly placeholder = input<string>()
  readonly button = input<string>()
  readonly subscribe = output<{ email: string }>()
  /** The class on <us-cta-email>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCtaEmail({
    title: undefined as unknown as string,
    subtitle: undefined,
    placeholder: undefined,
    button: undefined,
    onSubscribe: (event) => this.subscribe.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    effect(() => this.controller.setButton(this.button()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="cta-email"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'cta-email', controller: this.controller, agent: {'actions':{'reset':'Clear the form to enter another address.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
