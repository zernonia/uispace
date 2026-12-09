<script lang="ts">
  // Generated from registry/settings-billing/settings-billing.spec.mjs: edit the spec, then run `pnpm generate`.
  // Billing settings: the current plan with a switcher whose highlight slides across the plans, the card on file, and invoices to download.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSettingsBilling, type BillingPlan, type Invoice } from '@uiverse/core/blocks/settings-billing'

  let { plans, plan, card, invoices, renews, currency, onchangeplan, ondownload }: {
    plans: BillingPlan[]
    plan: string
    card?: { brand: string; last4: string; expires: string }
    invoices: Invoice[]
    renews?: string
    currency?: string
    onchangeplan?: (event: { id: string }) => void
    ondownload?: (event: { id: string }) => void
  } = $props()

  const controller = createSettingsBilling({
    plans: untrack(() => plans),
    plan: untrack(() => plan),
    card: untrack(() => card),
    invoices: untrack(() => invoices),
    renews: untrack(() => renews),
    currency: untrack(() => currency),
    onChangePlan: (event) => onchangeplan?.(event),
    onDownload: (event) => ondownload?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setPlans(plans))
  $effect(() => controller.setPlan(plan))
  $effect(() => controller.setCard(card))
  $effect(() => controller.setInvoices(invoices))
  $effect(() => controller.setRenews(renews))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="settings-billing" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="settings-billing-grid">
    <div data-slot="settings-billing-plan" data-changing={state.changing ? '' : undefined}>
      <div data-slot="settings-billing-current">
        <span>
          <small>Current plan</small>
          <b>{state.name}</b>
          <small>
            {state.price}
             per month
            {#if state.renews}
              <span> · renews {state.renews}</span>
            {/if}
          </small>
        </span>
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" aria-expanded={state.changing ? 'true' : 'false'} onclick={() => controller.change()}>
          {#if state.changing}
            <span>Cancel</span>
          {:else}
            <span>Change plan</span>
          {/if}
        </button>
      </div>
      {#if state.changing}
        <div data-slot="settings-billing-choose">
          <div data-slot="settings-billing-plans" role="radiogroup" aria-label="Plan" style:--at={state.at} style:--n={state.count}>
            <span data-slot="settings-billing-glow" aria-hidden="true"></span>
            {#each state.plans as x (x.id)}
              <button type="button" role="radio" aria-checked={x.on ? 'true' : 'false'} onclick={() => controller.pick(x.id)}>
                <b>{x.name}</b>
                <span>{x.money}<small>/mo</small></span>
                <small>{x.text}</small>
                {#if x.current}
                  <em>Current</em>
                {/if}
              </button>
            {/each}
          </div>
          <button type="button" data-slot="button" data-variant="solid" disabled={state.same} onclick={() => controller.confirm()}>Switch plan</button>
        </div>
      {/if}
    </div>
    {#each state.card as c (c.id)}
      <div data-slot="settings-billing-card">
        <small>Payment method</small>
        <div data-slot="settings-billing-cc" data-brand={c.brandId}>
          <i aria-hidden="true"></i>
          <b>{c.brand} ending {c.last4}</b>
          <small>Expires {c.expires}</small>
        </div>
      </div>
    {/each}
    <div data-slot="settings-billing-invoices">
      <h3>Invoices</h3>
      <ul>
        {#each state.invoices as v (v.id)}
          <li style:--i={v.i}>
            <span>{v.date}</span>
            <span data-slot="settings-billing-status" data-due={v.due ? '' : undefined}>{v.word}</span>
            <b>{v.money}</b>
            <button type="button" data-slot="settings-billing-download" aria-label={v.label} onclick={() => controller.download(v.id)}></button>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>
