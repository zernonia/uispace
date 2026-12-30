// Generated from registry/quote-calculator/quote-calculator.spec.mjs: edit the spec, then run `pnpm generate`.
// A price people work out themselves: sliders, choices and extras, with the total rolling along and a bar that shows what it is made of.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createQuoteCalculator, type QuoteField, type QuoteResult } from '@uispace/core/blocks/quote-calculator'
import { NumberTicker } from './number-ticker'
import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-quote-calculator',
  imports: [NumberTicker, Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="quote-calculator" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="quote-calculator-card">
        <div data-slot="quote-calculator-form">
          @for (f of state().fields; track f.id) {
            <div data-slot="quote-calculator-field" [style.--c]="f.color">
              @if (f.range) {
                <div data-slot="quote-calculator-slide">
                  <p><b>{{ f.label }}</b><output>{{ f.said }}</output></p>
                  <input type="range" data-slot="quote-calculator-range" [attr.data-id]="f.id" [attr.min]="f.min" [attr.max]="f.max" [attr.step]="f.step" [attr.value]="f.number" [attr.aria-label]="f.label" [attr.aria-valuetext]="f.said" [style.--fill]="f.fill" />
                </div>
              }
              @if (f.choice) {
                <div data-slot="quote-calculator-choice">
                  <p><b>{{ f.label }}</b></p>
                  <div uiRadioGroup [value]="f.pick" data-part="quote-calculator-options" data-variant="tiles" [attr.aria-label]="f.label" (valueChange)="controller.answer(f.id, $any($event))">
                    @for (o of f.options; track o.value) {
                      <button uiRadio [value]="o.value">
                        <b>{{ o.label }}</b>
                        <small>{{ o.note }}</small>
                        <span>{{ o.price }}</span>
                      </button>
                    }
                  </div>
                </div>
              }
              @if (f.extra) {
                <button type="button" data-slot="quote-calculator-extra" role="switch" [attr.aria-checked]="f.on ? 'true' : 'false'" (click)="controller.flip(f.id)">
                  <span><b>{{ f.label }}</b><small>{{ f.note }}</small></span>
                  <em>{{ f.price }}</em>
                  <i aria-hidden="true"></i>
                </button>
              }
            </div>
          }
        </div>
        <aside data-slot="quote-calculator-sum">
          <small>{{ state().totalLabel }}</small>
          <p data-slot="quote-calculator-total">
            <us-number-ticker [value]="state().total" [format]="state().format"></us-number-ticker>
          </p>
          <div data-slot="quote-calculator-bar" aria-hidden="true">
            @for (p of state().parts; track p.id) {
              <i [style.--c]="p.color" [style.--w]="p.share"></i>
            }
          </div>
          <ul data-slot="quote-calculator-lines">
            @for (l of state().lines; track l.id) {
              <li [style.--c]="l.color">
                <i aria-hidden="true"></i>
                <span>{{ l.label }}</span>
                <b>{{ l.money }}</b>
              </li>
            }
          </ul>
          <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Send this quote request." (click)="controller.send()">{{ state().cta }}</button>
          @if (state().note) {
            <small data-slot="quote-calculator-note">{{ state().note }}</small>
          }
        </aside>
      </div>
    </section>
  `,
})
export class QuoteCalculator {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly fields = input.required<QuoteField[]>()
  readonly base = input<number>()
  readonly baseLabel = input<string>()
  readonly currency = input<string>()
  readonly totalLabel = input<string>()
  readonly note = input<string>()
  readonly cta = input<string>()
  readonly change = output<QuoteResult>()
  readonly send = output<QuoteResult>()
  /** The class on <us-quote-calculator>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createQuoteCalculator({
    heading: undefined,
    subheading: undefined,
    fields: [] as QuoteField[],
    base: undefined,
    baseLabel: undefined,
    currency: undefined,
    totalLabel: undefined,
    note: undefined,
    cta: undefined,
    onChange: (event) => this.change.emit(event),
    onSend: (event) => this.send.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setFields(this.fields()))
    effect(() => this.controller.setBase(this.base()))
    effect(() => this.controller.setBaseLabel(this.baseLabel()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setTotalLabel(this.totalLabel()))
    effect(() => this.controller.setNote(this.note()))
    effect(() => this.controller.setCta(this.cta()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="quote-calculator"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'quote-calculator', controller: this.controller, agent: {'actions':{'answer':'Answer one question: pass its id and a number, an option’s value, or true or false.','send':'Send the quote.'},'confirm':{'send':'Send this quote request.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
