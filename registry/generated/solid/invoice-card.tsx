// Generated from registry/invoice-card/invoice-card.spec.mjs: edit the spec, then run `pnpm generate`.
// An invoice: the lines and totals, a link and QR code to pay, and Mark paid.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createInvoiceCard, type InvoiceLine } from '@uispace/core/blocks/invoice-card'
import { Status } from './status'
import { DataTable } from './data-table'
import { QrCode } from './qr-code'
import { Clipboard } from './clipboard'

export interface InvoiceCardProps {
  heading?: string
  subheading?: string
  number: string
  client: string
  due: string
  lines: InvoiceLine[]
  tax?: number
  currency?: string
  link?: string
  onPaid?: (event: { number: string; total: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function InvoiceCard(props: InvoiceCardProps) {
  const controller = createInvoiceCard({
    heading: props.heading,
    subheading: props.subheading,
    number: props.number,
    client: props.client,
    due: props.due,
    lines: props.lines,
    tax: props.tax,
    currency: props.currency,
    link: props.link,
    onPaid: (event) => props.onPaid?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.number, (value) => controller.setNumber(value))
  createEffect(() => props.client, (value) => controller.setClient(value))
  createEffect(() => props.due, (value) => controller.setDue(value))
  createEffect(() => props.lines, (value) => controller.setLines(value))
  createEffect(() => props.tax, (value) => controller.setTax(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.link, (value) => controller.setLink(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'invoice-card', controller: controller, agent: {'actions':{'pay':'Mark the invoice as paid.'},'confirm':{'pay':'Mark the invoice as paid.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="invoice-card" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <article data-slot="invoice-card-sheet" data-paid={state().paid ? '' : undefined}>
        <header>
          <div>
            <small>Invoice</small>
            <b>{state().number}</b>
            <small>{'Billed to '}{state().client}</small>
          </div>
          <Status status={state().status} label={state().statusLabel} />
        </header>
        <DataTable columns={state().columns} rows={state().rows} />
        <dl data-slot="invoice-card-totals">
          <For each={state().totals} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <div><dt>{t$().label}</dt><dd>{t$().value}</dd></div>
            )}
          </For>
        </dl>
        <footer>
          <QrCode label="Scan to pay" value={state().link} />
          <div>
            <small>Pay online</small>
            <Clipboard value={state().link} />
            <button type="button" data-slot="button" data-agent-confirm="Mark the invoice as paid." disabled={state().paid} onClick={() => controller.pay()}>{state().paidLabel}</button>
          </div>
        </footer>
      </article>
    </section>
  )
}
