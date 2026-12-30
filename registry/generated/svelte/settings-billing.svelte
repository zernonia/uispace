<script lang="ts">
  // Generated from registry/settings-billing/settings-billing.spec.mjs: edit the spec, then run `pnpm generate`.
  // Billing settings: the current plan with a switcher whose highlight slides across the plans, the card on file, and invoices to download.
  import { onMount, untrack } from 'svelte'
  import { createSettingsBilling, type BillingPlan, type Invoice } from '@uispace/core/blocks/settings-billing'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { plans, plan, card, invoices, renews, currency, onchangeplan, ondownload, class: className }: {
    plans: BillingPlan[]
    plan: string
    card?: { brand: string; last4: string; expires: string }
    invoices: Invoice[]
    renews?: string
    currency?: string
    onchangeplan?: (event: { id: string }) => void
    ondownload?: (event: { id: string }) => void
    class?: string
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
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setPlans(plans))
  $effect(() => controller.setPlan(plan))
  $effect(() => controller.setCard(card))
  $effect(() => controller.setInvoices(invoices))
  $effect(() => controller.setRenews(renews))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-billing', controller: controller, agent: {'actions':{'change':'Open the plan switcher.','pick':'Choose a plan in the switcher: pass its id.','confirm':'Change the subscription to the chosen plan.','download':'Download an invoice: pass its id.'},'confirm':{'confirm':'Change the subscription to the chosen plan.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="settings-billing" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="settings-billing-grid">
    <div data-slot="settings-billing-plan" data-changing={view.changing ? '' : undefined}>
      <div data-slot="settings-billing-current">
        <span>
          <small>Current plan</small>
          <b>{view.name}</b>
          <small>
            {view.price}
             per month
            {#if view.renews}
              <span> · renews {view.renews}</span>
            {/if}
          </small>
        </span>
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" aria-expanded={view.changing ? 'true' : 'false'} onclick={() => controller.change()}>
          {#if view.changing}
            <span>Cancel</span>
          {:else}
            <span>Change plan</span>
          {/if}
        </button>
      </div>
      {#if view.changing}
        <div data-slot="settings-billing-choose">
          <RadioGroup data-part="settings-billing-plans" data-variant="tiles" aria-label="Plan" style={`--at: ${view.at}; --n: ${view.count}`} value={view.planPick} onValueChange={($value: any) => controller.pick($value)}>
            <span data-slot="settings-billing-glow" aria-hidden="true"></span>
            {#each view.plans as x (x.id)}
              <Radio value={x.id}>
                <b>{x.name}</b>
                <span>{x.money}<small>/mo</small></span>
                <small>{x.text}</small>
                {#if x.current}
                  <em>Current</em>
                {/if}
              </Radio>
            {/each}
          </RadioGroup>
          <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Change the subscription to the chosen plan." disabled={view.same} onclick={() => controller.confirm()}>Switch plan</button>
        </div>
      {/if}
    </div>
    {#each view.card as c (c.id)}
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
        {#each view.invoices as v (v.id)}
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
