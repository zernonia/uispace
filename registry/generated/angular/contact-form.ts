// Generated from registry/contact-form/contact-form.spec.mjs: edit the spec, then run `pnpm generate`.
// Contact details beside a form that checks each field on submit, shows what to fix, and thanks the sender when it is sent.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createContactForm, type ContactDetail } from '@uispace/core/blocks/contact-form'

@Component({
  selector: 'us-contact-form',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="contact-form" data-block data-us [attr.class]="hostClass()">
      <div data-slot="contact-form-layout">
        <div data-slot="contact-form-info">
          <h2>{{ state().title }}</h2>
          <p>{{ state().subtitle }}</p>
          <dl>
            @for (d of state().details; track d.id) {
              <div><dt>{{ d.label }}</dt><dd>{{ d.value }}</dd></div>
            }
          </dl>
        </div>
        @if (!state().sent) {
          <form data-slot="contact-form-form" novalidate>
            <label data-slot="contact-form-field">
              <span>Name</span>
              <input name="name" autocomplete="name" data-slot="input" [attr.aria-invalid]="state().errors.name ? 'true' : undefined" />
              <small>{{ state().errors.name }}</small>
            </label>
            <label data-slot="contact-form-field">
              <span>Email</span>
              <input name="email" type="email" autocomplete="email" data-slot="input" [attr.aria-invalid]="state().errors.email ? 'true' : undefined" />
              <small>{{ state().errors.email }}</small>
            </label>
            <label data-slot="contact-form-field">
              <span>Message</span>
              <textarea name="message" data-slot="textarea" [attr.aria-invalid]="state().errors.message ? 'true' : undefined"></textarea>
              <small>{{ state().errors.message }}</small>
            </label>
            <button type="submit" data-slot="button" data-variant="solid" [disabled]="state().sending">{{ state().sending ? 'Sending…' : 'Send message' }}</button>
          </form>
        } @else {
          <div data-slot="contact-form-sent" role="status">
            <span data-slot="cta-email-check" aria-hidden="true"></span>
            <b>Message sent</b>
            <p>Thanks for writing. We reply within one working day.</p>
            <button type="button" data-slot="button" data-variant="outline" (click)="controller.reset()">Send another</button>
          </div>
        }
      </div>
    </section>
  `,
})
export class ContactForm {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly details = input<ContactDetail[]>()
  readonly send = output<{ name: string; email: string; message: string }>()
  /** The class on <us-contact-form>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createContactForm({
    title: undefined as unknown as string,
    subtitle: undefined,
    details: undefined,
    onSend: (event) => this.send.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setDetails(this.details()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="contact-form"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'contact-form', controller: this.controller, agent: {'actions':{'reset':'Clear the form to send another message.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
