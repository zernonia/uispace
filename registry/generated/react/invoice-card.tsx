'use client'
// Generated from registry/invoice-card/invoice-card.spec.mjs: edit the spec, then run `pnpm generate`.
// An invoice: the lines and totals, a link and QR code to pay, and Mark paid.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function InvoiceCard(props: InvoiceCardProps) {
  const [controller] = useState(() => createInvoiceCard({ heading: props.heading, subheading: props.subheading, number: props.number, client: props.client, due: props.due, lines: props.lines, tax: props.tax, currency: props.currency, link: props.link }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPaid: props.onPaid })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setNumber(props.number), [controller, props.number])
  useEffect(() => controller.setClient(props.client), [controller, props.client])
  useEffect(() => controller.setDue(props.due), [controller, props.due])
  useEffect(() => controller.setLines(props.lines), [controller, props.lines])
  useEffect(() => controller.setTax(props.tax), [controller, props.tax])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setLink(props.link), [controller, props.link])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'invoice-card', controller: controller, agent: {'actions':{'pay':'Mark the invoice as paid.'},'confirm':{'pay':'Mark the invoice as paid.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="invoice-card" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <article data-slot="invoice-card-sheet" data-paid={state.paid ? '' : undefined}>
        <header>
          <div>
            <small>Invoice</small>
            <b>{state.number}</b>
            <small>{'Billed to '}{state.client}</small>
          </div>
          <Status status={state.status} label={state.statusLabel} />
        </header>
        <DataTable columns={state.columns} rows={state.rows} />
        <dl data-slot="invoice-card-totals">
          {state.totals.map((t) => (
            <div key={t.id}><dt>{t.label}</dt><dd>{t.value}</dd></div>
          ))}
        </dl>
        <footer>
          <QrCode label="Scan to pay" value={state.link} />
          <div>
            <small>Pay online</small>
            <Clipboard value={state.link} />
            <button type="button" data-slot="button" data-agent-confirm="Mark the invoice as paid." disabled={state.paid} onClick={() => controller.pay()}>{state.paidLabel}</button>
          </div>
        </footer>
      </article>
    </section>
  )
}
