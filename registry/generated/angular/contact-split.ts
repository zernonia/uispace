// Generated from registry/contact-split/contact-split.spec.mjs: edit the spec, then run `pnpm generate`.
// Contact in two halves: ways to reach the team over a map with a bouncing pin, and a form with topic chips that turns into a thank-you once sent.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createContactSplit, type ContactWay } from '@uispace/core/blocks/contact-split'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-contact-split',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="contact-split" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="contact-split-card">
        <div data-slot="contact-split-info">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
          <dl>
            @for (w of state().ways; track w.id) {
              <div [attr.data-way]="w.id" [style.--i]="w.i"><dt>{{ w.label }}</dt><dd>{{ w.value }}</dd></div>
            }
          </dl>
          <div data-slot="contact-split-map" aria-hidden="true">
            <i></i>
            @if (state().city) {
              <span>{{ state().city }}</span>
            }
          </div>
        </div>
        <div data-slot="contact-split-side">
          @if (!state().done) {
            <form data-slot="contact-split-form" novalidate>
              <div uiRadioGroup [value]="state().topicPick" data-part="contact-split-topics" data-variant="chips" aria-label="Topic" (valueChange)="controller.topic($any($event))">
                @for (t of state().topics; track t.id) {
                  <button uiRadio [value]="t.id">{{ t.t }}</button>
                }
              </div>
              <label><span>Name</span><input name="name" autocomplete="name" /></label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autocomplete="email" />
              </label>
              <label><span>Message</span><textarea name="message"></textarea></label>
              <p data-slot="contact-split-error" aria-live="polite">{{ state().error }}</p>
              <button type="submit" data-slot="button" data-variant="solid" [disabled]="state().busy">
                @if (state().busy) {
                  <span>Sending…</span>
                } @else {
                  <span>Send message</span>
                }
              </button>
            </form>
          } @else {
            <div data-slot="contact-split-done" role="status">
              <span data-slot="contact-split-plane" aria-hidden="true"></span>
              <h3>Thanks, {{ state().name }}!</h3>
              <p>We usually reply within a working day.</p>
              <button type="button" data-slot="button" data-variant="outline" data-size="sm" (click)="controller.again()">Send another</button>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ContactSplit {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly ways = input.required<ContactWay[]>()
  readonly topics = input<string[]>()
  readonly city = input<string>()
  readonly send = output<{ topic: string; name: string; email: string; message: string }>()
  /** The class on <us-contact-split>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createContactSplit({
    heading: undefined as unknown as string,
    subheading: undefined,
    ways: [] as ContactWay[],
    topics: undefined,
    city: undefined,
    onSend: (event) => this.send.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setWays(this.ways()))
    effect(() => this.controller.setTopics(this.topics()))
    effect(() => this.controller.setCity(this.city()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="contact-split"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'contact-split', controller: this.controller, agent: {'actions':{'topic':'Choose a topic chip: pass its text.','again':'Clear the form to send another message.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
