<script lang="ts">
  // Generated from registry/budget-planner/budget-planner.spec.mjs: edit the spec, then run `pnpm generate`.
  // A budget planner: two ratio sliders split income into spending and saving, and spending into needs and wants; the donut follows.
  import { onMount, untrack } from 'svelte'
  import { createBudgetPlanner } from '@uispace/core/blocks/budget-planner'
  import RatioSlider from './ratio-slider.svelte'
  import DonutChart from './donut-chart.svelte'

  let { heading, subheading, income, save, needs, currency, onchange, class: className }: {
    heading?: string
    subheading?: string
    income: number
    save?: number
    needs?: number
    currency?: string
    onchange?: (event: { needs: number; wants: number; savings: number }) => void
    class?: string
  } = $props()

  const controller = createBudgetPlanner({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    income: untrack(() => income),
    save: untrack(() => save),
    needs: untrack(() => needs),
    currency: untrack(() => currency),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setIncome(income))
  $effect(() => controller.setSave(save))
  $effect(() => controller.setNeeds(needs))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'budget-planner', controller: controller, agent: {'actions':{'spend':'Set the share of income that is spent, 0 to 100; the rest is saved.','needs':'Set the share of spending that goes on needs, 0 to 100; the rest is wants.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="budget-planner" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="budget-planner-grid">
    <article data-slot="block-panel" data-panel="split">
      <header data-slot="block-panel-head">
        <h3>{view.income}</h3>
        <span data-slot="block-note">a month</span>
      </header>
      <p data-slot="block-note">Spend or save</p>
      <RatioSlider leftLabel="Spend" rightLabel="Save" value={view.spend} step={5} onchange={($event) => controller.spend($event.value)} />
      <p data-slot="block-note">Of what you spend</p>
      <RatioSlider leftLabel="Needs" rightLabel="Wants" value={view.needsShare} step={5} onchange={($event) => controller.needs($event.value)} />
    </article>
    <article data-slot="block-panel" data-panel="result">
      <header data-slot="block-panel-head"><h3>Your month</h3></header>
      <DonutChart label="Monthly" data={view.slices} />
      <dl data-slot="block-figures">
        {#each view.figures as f (f.id)}
          <div><dt>{f.label} · {f.share}</dt><dd>{f.value}</dd></div>
        {/each}
      </dl>
      <p data-slot="block-note" aria-live="polite">{view.yearly}</p>
    </article>
  </div>
</section>
