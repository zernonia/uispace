<script lang="ts">
  // Generated from registry/dashboard-orders/dashboard-orders.spec.mjs: edit the spec, then run `pnpm generate`.
  // Recent orders: status tabs with counts, sortable totals and dates, and rows that open in place to show what was bought, with a refund.
  import { onMount, untrack } from 'svelte'
  import { createDashboardOrders, type Order } from '@uispace/core/blocks/dashboard-orders'

  import { Tabs, TabsIndicator, TabsList, TabsTab } from '@ui-sdk/svelte/tabs'

  let { heading, orders, currency, onrefund, class: className }: {
    heading?: string
    orders: Order[]
    currency?: string
    onrefund?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createDashboardOrders({
    heading: untrack(() => heading),
    orders: untrack(() => orders),
    currency: untrack(() => currency),
    onRefund: (event) => onrefund?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setOrders(orders))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-orders', controller: controller, agent: {'actions':{'status':'Show one status: pass \'paid\', \'pending\', \'refunded\' or \'failed\'; \'\' shows all.','sort':'Sort by \'date\' or \'total\'; the same again reverses.','toggle':'Open or close an order’s lines: pass the order id.','refund':'Refund an order: pass the order id.'},'confirm':{'refund':'Refund an order.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-orders" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="dashboard-orders-card">
    <header data-slot="dashboard-orders-head">
      <h2>{view.heading}</h2>
      <Tabs data-part="dashboard-orders-root" value={view.statusPick} onValueChange={($value: any) => controller.status($value)}>
        <TabsList data-part="dashboard-orders-tabs" aria-label="Status">
          <TabsIndicator></TabsIndicator>
          {#each view.tabs as t (t.id)}
            <TabsTab value={t.id}>{t.label}<small>{t.n}</small></TabsTab>
          {/each}
        </TabsList>
      </Tabs>
    </header>
    <div data-slot="dashboard-orders-table" role="table" aria-label="Orders">
      <div data-slot="dashboard-orders-row" data-head="" role="row">
        <span role="columnheader">Order</span>
        <span role="columnheader">Customer</span>
        <span role="columnheader">Status</span>
        <span role="columnheader" aria-sort={view.sortDate}>
          <button type="button" data-slot="dashboard-orders-sort" onclick={() => controller.sort('date')}>Date</button>
        </span>
        <span role="columnheader" aria-sort={view.sortTotal}>
          <button type="button" data-slot="dashboard-orders-sort" onclick={() => controller.sort('total')}>Total</button>
        </span>
      </div>
      {#each view.rows as o (o.id)}
        <div data-slot="dashboard-orders-group" role="rowgroup" data-open={o.open ? '' : undefined} style:--i={o.i}>
          <div data-slot="dashboard-orders-row" role="row">
            <span role="cell">
              <button type="button" data-slot="dashboard-orders-id" aria-expanded={o.open ? 'true' : 'false'} onclick={() => controller.toggle(o.id)}>#{o.id}</button>
            </span>
            <span role="cell" data-slot="dashboard-orders-who">
              <i aria-hidden="true">{o.initials}</i>
              <span><b>{o.customer}</b><small>{o.email}</small></span>
            </span>
            <span role="cell">
              <span data-slot="dashboard-orders-status" data-status={o.status}>{o.word}</span>
            </span>
            <span role="cell" data-slot="dashboard-orders-date">{o.date}</span>
            <span role="cell" data-slot="dashboard-orders-total">{o.money}</span>
          </div>
          {#if o.open}
            <div data-slot="dashboard-orders-detail" role="row">
              <div role="cell">
                <small>{o.count}</small>
                <ul>
                  {#each o.list as it (it.id)}
                    <li>{it.t}</li>
                  {/each}
                </ul>
                {#if o.canRefund}
                  <button type="button" data-slot="button" data-variant="outline" data-size="sm" data-agent-confirm="Refund an order." onclick={() => controller.refund(o.id)}>Refund</button>
                {/if}
              </div>
            </div>
          {/if}
        </div>
      {/each}
      {#if view.empty}
        <p data-slot="dashboard-orders-empty">No orders with this status.</p>
      {/if}
    </div>
  </div>
</section>
