// Generated from registry/settings-billing/settings-billing.spec.mjs: edit the spec, then run `pnpm generate`.
// Billing settings: the current plan with a switcher whose highlight slides across the plans, the card on file, and invoices to download.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSettingsBilling, type BillingPlan, type Invoice } from '@uispace/core/blocks/settings-billing'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-settings-billing',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="settings-billing" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="settings-billing-grid">
        <div data-slot="settings-billing-plan" [attr.data-changing]="state().changing ? '' : undefined">
          <div data-slot="settings-billing-current">
            <span>
              <small>Current plan</small>
              <b>{{ state().name }}</b>
              <small>
                {{ state().price }}
                 per month
                @if (state().renews) {
                  <span> · renews {{ state().renews }}</span>
                }
              </small>
            </span>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" [attr.aria-expanded]="state().changing ? 'true' : 'false'" (click)="controller.change()">
              @if (state().changing) {
                <span>Cancel</span>
              } @else {
                <span>Change plan</span>
              }
            </button>
          </div>
          @if (state().changing) {
            <div data-slot="settings-billing-choose">
              <div uiRadioGroup [value]="state().planPick" data-part="settings-billing-plans" data-variant="tiles" aria-label="Plan" [style.--at]="state().at" [style.--n]="state().count" (valueChange)="controller.pick($any($event))">
                <span data-slot="settings-billing-glow" aria-hidden="true"></span>
                @for (x of state().plans; track x.id) {
                  <button uiRadio [value]="x.id">
                    <b>{{ x.name }}</b>
                    <span>{{ x.money }}<small>/mo</small></span>
                    <small>{{ x.text }}</small>
                    @if (x.current) {
                      <em>Current</em>
                    }
                  </button>
                }
              </div>
              <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Change the subscription to the chosen plan." [disabled]="state().same" (click)="controller.confirm()">Switch plan</button>
            </div>
          }
        </div>
        @for (c of state().card; track c.id) {
          <div data-slot="settings-billing-card">
            <small>Payment method</small>
            <div data-slot="settings-billing-cc" [attr.data-brand]="c.brandId">
              <i aria-hidden="true"></i>
              <b>{{ c.brand }} ending {{ c.last4 }}</b>
              <small>Expires {{ c.expires }}</small>
            </div>
          </div>
        }
        <div data-slot="settings-billing-invoices">
          <h3>Invoices</h3>
          <ul>
            @for (v of state().invoices; track v.id) {
              <li [style.--i]="v.i">
                <span>{{ v.date }}</span>
                <span data-slot="settings-billing-status" [attr.data-due]="v.due ? '' : undefined">{{ v.word }}</span>
                <b>{{ v.money }}</b>
                <button type="button" data-slot="settings-billing-download" [attr.aria-label]="v.label" (click)="controller.download(v.id)"></button>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class SettingsBilling {
  readonly plans = input.required<BillingPlan[]>()
  readonly plan = input.required<string>()
  readonly card = input<{ brand: string; last4: string; expires: string }>()
  readonly invoices = input.required<Invoice[]>()
  readonly renews = input<string>()
  readonly currency = input<string>()
  readonly changePlan = output<{ id: string }>()
  readonly download = output<{ id: string }>()
  /** The class on <us-settings-billing>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSettingsBilling({
    plans: [] as BillingPlan[],
    plan: undefined as unknown as string,
    card: undefined,
    invoices: [] as Invoice[],
    renews: undefined,
    currency: undefined,
    onChangePlan: (event) => this.changePlan.emit(event),
    onDownload: (event) => this.download.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setPlans(this.plans()))
    effect(() => this.controller.setPlan(this.plan()))
    effect(() => this.controller.setCard(this.card()))
    effect(() => this.controller.setInvoices(this.invoices()))
    effect(() => this.controller.setRenews(this.renews()))
    effect(() => this.controller.setCurrency(this.currency()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="settings-billing"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'settings-billing', controller: this.controller, agent: {'actions':{'change':'Open the plan switcher.','pick':'Choose a plan in the switcher: pass its id.','confirm':'Change the subscription to the chosen plan.','download':'Download an invoice: pass its id.'},'confirm':{'confirm':'Change the subscription to the chosen plan.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
