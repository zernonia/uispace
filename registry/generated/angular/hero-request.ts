// Generated from registry/hero-request/hero-request.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a request to try: real code beside the promise, a choice of who it goes to, and each step of the delivery landing one by one until the message arrives on a phone.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroRequest, type RequestSample, type RequestCase } from '@uispace/core/blocks/hero-request'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'
import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-hero-request',
  imports: [SegmentedControl, SegmentedControlIndicator, SegmentedControlItem, Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-request" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-request-layout">
        <div data-slot="hero-request-copy">
          <h1>{{ state().heading }}</h1>
          @if (state().subheading) {
            <p data-slot="hero-request-subheading">{{ state().subheading }}</p>
          }
          <div data-slot="hero-request-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" (click)="controller.act('primary')">{{ state().primary }}</button>
            @if (state().secondary) {
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" (click)="controller.act('secondary')">{{ state().secondary }}</button>
            }
          </div>
          @if (state().note) {
            <p data-slot="hero-request-note">{{ state().note }}</p>
          }
        </div>
        <div data-slot="hero-request-panel">
          <div data-slot="hero-request-bar">
            <div uiSegmentedControl [value]="state().sample" data-part="hero-request-languages" aria-label="Language" (valueChange)="controller.language($any($event))">
              <span uiSegmentedControlIndicator></span>
              @for (s of state().samples; track s.id) {
                <button uiSegmentedControlItem [value]="s.id">{{ s.label }}</button>
              }
            </div>
          </div>
          <pre data-slot="hero-request-code" tabindex="0" aria-label="The request">
            <code>
              @for (l of state().lines; track l.id) {
                <span data-slot="hero-request-line">
                  @for (t of l.tokens; track t.id) {
                    <span [attr.data-kind]="t.kind">{{ t.text }}</span>
                  }
                </span>
              }
            </code>
          </pre>
          <div data-slot="hero-request-try">
            <div uiRadioGroup [value]="state().pick" data-variant="chips" data-part="hero-request-cases" aria-label="Send it to" (valueChange)="controller.choose($any($event))">
              @for (c of state().cases; track c.id) {
                <button uiRadio [value]="c.id">{{ c.label }}</button>
              }
            </div>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" [disabled]="state().running" (click)="controller.dispatch()">{{ state().sendLabel }}</button>
          </div>
          <div data-slot="hero-request-result">
            <ol data-slot="hero-request-steps">
              @for (x of state().steps; track x.id) {
                <li [attr.data-state]="x.state" [attr.data-shown]="x.shown ? '' : undefined">
                  <i aria-hidden="true">
                    @if (x.state === 'ok') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                    } @else {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path></svg>
                    }
                  </i>
                  <span><b>{{ x.label }}</b><small>{{ x.text }}</small></span>
                  @if (x.time) {
                    <time>{{ x.time }}</time>
                  }
                </li>
              }
            </ol>
            <div data-slot="hero-request-phone" aria-hidden="true" [attr.data-arrived]="state().arrived ? '' : undefined">
              <div data-slot="hero-request-message">
                <p><b>{{ state().sender }}</b><small>{{ state().app }}</small></p>
                <p>{{ state().message }}</p>
              </div>
            </div>
          </div>
          <p data-slot="hero-request-status" role="status">{{ state().status }}</p>
        </div>
      </div>
    </section>
  `,
})
export class HeroRequest {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly primary = input<string>()
  readonly secondary = input<string>()
  readonly note = input<string>()
  readonly samples = input.required<RequestSample[]>()
  readonly cases = input.required<RequestCase[]>()
  readonly sender = input<string>()
  readonly message = input<string>()
  readonly button = input<string>()
  readonly action = output<{ action: 'primary' | 'secondary' }>()
  readonly send = output<{ id: string }>()
  /** The class on <us-hero-request>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroRequest({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    secondary: undefined,
    note: undefined,
    samples: [] as RequestSample[],
    cases: [] as RequestCase[],
    sender: undefined,
    message: undefined,
    button: undefined,
    onAction: (event) => this.action.emit(event),
    onSend: (event) => this.send.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPrimary(this.primary()))
    effect(() => this.controller.setSecondary(this.secondary()))
    effect(() => this.controller.setNote(this.note()))
    effect(() => this.controller.setSamples(this.samples()))
    effect(() => this.controller.setCases(this.cases()))
    effect(() => this.controller.setSender(this.sender()))
    effect(() => this.controller.setMessage(this.message()))
    effect(() => this.controller.setButton(this.button()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-request"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-request', controller: this.controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.','choose':'Choose who the message goes to and send it: pass the case’s id.','language':'Show the code in another language: pass the sample’s id.','dispatch':'Send the example request again.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
