<script lang="ts">
  // Generated from registry/orders-table/orders-table.spec.mjs: edit the spec, then run `pnpm generate`.
  // Orders: a sortable table narrowed by a status filter and a search, with counts per status.
  import { onMount, untrack } from 'svelte'
  import { createOrdersTable, type OrderRow } from '@uispace/core/blocks/orders-table'
  import ExpandingSearch from './expanding-search.svelte'
  import NativeSelect from './native-select.svelte'
  import DataTable from './data-table.svelte'

  let { heading, subheading, orders, currency, class: className }: {
    heading?: string
    subheading?: string
    orders: OrderRow[]
    currency?: string
    class?: string
  } = $props()

  const controller = createOrdersTable({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    orders: untrack(() => orders),
    currency: untrack(() => currency),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setOrders(orders))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'orders-table', controller: controller, agent: {'actions':{'status':'Show one status: pass it as on the filter.','search':'Filter the orders: pass the search text.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="orders-table" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="orders-table-bar">
    <ul>
      {#each view.counts as c (c.id)}
        <li>
          <button type="button" aria-pressed={c.on ? 'true' : 'false'} onclick={() => controller.status(c.id)}>{c.label}<b>{c.n}</b></button>
        </li>
      {/each}
    </ul>
    <div>
      <ExpandingSearch onquery={($event) => controller.search($event.query)} />
      <NativeSelect options={view.options} value={view.status} onvaluechange={($event) => controller.status($event.value)} />
    </div>
  </div>
  <DataTable columns={view.columns} rows={view.rows} />
  <p data-slot="block-note" aria-live="polite">{view.shown}</p>
</section>
