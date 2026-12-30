<script lang="ts">
  // Generated from registry/invoice-card/invoice-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // An invoice: the lines and totals, a link and QR code to pay, and Mark paid.
  import { onMount, untrack } from 'svelte'
  import { createInvoiceCard, type InvoiceLine } from '@uispace/core/blocks/invoice-card'
  import Status from './status.svelte'
  import DataTable from './data-table.svelte'
  import QrCode from './qr-code.svelte'
  import Clipboard from './clipboard.svelte'

  let { heading, subheading, number, client, due, lines, tax, currency, link, onpaid, class: className }: {
    heading?: string
    subheading?: string
    number: string
    client: string
    due: string
    lines: InvoiceLine[]
    tax?: number
    currency?: string
    link?: string
    onpaid?: (event: { number: string; total: number }) => void
    class?: string
  } = $props()

  const controller = createInvoiceCard({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    number: untrack(() => number),
    client: untrack(() => client),
    due: untrack(() => due),
    lines: untrack(() => lines),
    tax: untrack(() => tax),
    currency: untrack(() => currency),
    link: untrack(() => link),
    onPaid: (event) => onpaid?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setNumber(number))
  $effect(() => controller.setClient(client))
  $effect(() => controller.setDue(due))
  $effect(() => controller.setLines(lines))
  $effect(() => controller.setTax(tax))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setLink(link))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'invoice-card', controller: controller, agent: {'actions':{'pay':'Mark the invoice as paid.'},'confirm':{'pay':'Mark the invoice as paid.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="invoice-card" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <article data-slot="invoice-card-sheet" data-paid={view.paid ? '' : undefined}>
    <header>
      <div>
        <small>Invoice</small>
        <b>{view.number}</b>
        <small>Billed to {view.client}</small>
      </div>
      <Status status={view.status} label={view.statusLabel} />
    </header>
    <DataTable columns={view.columns} rows={view.rows} />
    <dl data-slot="invoice-card-totals">
      {#each view.totals as t (t.id)}
        <div><dt>{t.label}</dt><dd>{t.value}</dd></div>
      {/each}
    </dl>
    <footer>
      <QrCode label="Scan to pay" value={view.link} />
      <div>
        <small>Pay online</small>
        <Clipboard value={view.link} />
        <button type="button" data-slot="button" data-agent-confirm="Mark the invoice as paid." disabled={view.paid} onclick={() => controller.pay()}>{view.paidLabel}</button>
      </div>
    </footer>
  </article>
</section>
