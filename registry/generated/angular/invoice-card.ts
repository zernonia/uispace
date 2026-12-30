// Generated from registry/invoice-card/invoice-card.spec.mjs: edit the spec, then run `pnpm generate`.
// An invoice: the lines and totals, a link and QR code to pay, and Mark paid.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createInvoiceCard, type InvoiceLine } from '@uispace/core/blocks/invoice-card'
import { Status } from './status'
import { DataTable } from './data-table'
import { QrCode } from './qr-code'
import { Clipboard } from './clipboard'

@Component({
  selector: 'us-invoice-card',
  imports: [Status, DataTable, QrCode, Clipboard],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="invoice-card" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <article data-slot="invoice-card-sheet" [attr.data-paid]="state().paid ? '' : undefined">
        <header>
          <div>
            <small>Invoice</small>
            <b>{{ state().number }}</b>
            <small>Billed to {{ state().client }}</small>
          </div>
          <us-status [status]="state().status" [label]="state().statusLabel"></us-status>
        </header>
        <us-data-table [columns]="state().columns" [rows]="state().rows"></us-data-table>
        <dl data-slot="invoice-card-totals">
          @for (t of state().totals; track t.id) {
            <div><dt>{{ t.label }}</dt><dd>{{ t.value }}</dd></div>
          }
        </dl>
        <footer>
          <us-qr-code label="Scan to pay" [value]="state().link"></us-qr-code>
          <div>
            <small>Pay online</small>
            <us-clipboard [value]="state().link"></us-clipboard>
            <button type="button" data-slot="button" data-agent-confirm="Mark the invoice as paid." [disabled]="state().paid" (click)="controller.pay()">{{ state().paidLabel }}</button>
          </div>
        </footer>
      </article>
    </section>
  `,
})
export class InvoiceCard {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly number = input.required<string>()
  readonly client = input.required<string>()
  readonly due = input.required<string>()
  readonly lines = input.required<InvoiceLine[]>()
  readonly tax = input<number>()
  readonly currency = input<string>()
  readonly link = input<string>()
  readonly paid = output<{ number: string; total: number }>()
  /** The class on <us-invoice-card>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createInvoiceCard({
    heading: undefined,
    subheading: undefined,
    number: undefined as unknown as string,
    client: undefined as unknown as string,
    due: undefined as unknown as string,
    lines: [] as InvoiceLine[],
    tax: undefined,
    currency: undefined,
    link: undefined,
    onPaid: (event) => this.paid.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setNumber(this.number()))
    effect(() => this.controller.setClient(this.client()))
    effect(() => this.controller.setDue(this.due()))
    effect(() => this.controller.setLines(this.lines()))
    effect(() => this.controller.setTax(this.tax()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setLink(this.link()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="invoice-card"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'invoice-card', controller: this.controller, agent: {'actions':{'pay':'Mark the invoice as paid.'},'confirm':{'pay':'Mark the invoice as paid.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
