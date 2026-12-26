<script lang="ts">
  // Generated from registry/pricing-compare/pricing-compare.spec.mjs: edit the spec, then run `pnpm generate`.
  // A plan comparison table: plans across the top, features down the side, ticks and values in the cells; the column under the pointer lights up.
  import { onMount, untrack } from 'svelte'
  import { createPricingCompare, type CompareRow } from '@uispace/core/blocks/pricing-compare'

  let { title, plans, rows, class: className }: {
    title: string
    plans: string[]
    rows: CompareRow[]
    class?: string
  } = $props()

  const controller = createPricingCompare({
    title: untrack(() => title),
    plans: untrack(() => plans),
    rows: untrack(() => rows),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setPlans(plans))
  $effect(() => controller.setRows(rows))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-compare', controller: controller, agent: {'actions':{'point':'Light one plan’s column by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="pricing-compare" data-block="" data-us="" bind:this={root} class={className}>
  <header data-slot="block-head"><h2>{view.title}</h2></header>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="pricing-compare-scroll" tabindex="0" role="region" aria-label={view.title}>
    <table data-slot="pricing-compare-table">
      <thead>
        <tr>
          <th scope="col"><span data-slot="sr-only">Feature</span></th>
          {#each view.heads as h (h.id)}
            <th scope="col" data-featured={h.featured ? '' : undefined} data-hot={h.hot ? '' : undefined} data-col={h.index}>{h.name}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each view.rows as r (r.id)}
          <tr>
            <th scope="row">{r.feature}</th>
            {#each r.cells as c (c.id)}
              <td data-featured={c.featured ? '' : undefined} data-hot={c.hot ? '' : undefined} data-col={c.index}>
                {#if c.yes}
                  <span data-slot="pricing-compare-yes" role="img" aria-label="Included"></span>
                {/if}
                {#if c.no}
                  <span data-slot="pricing-compare-no" role="img" aria-label="Not included"></span>
                {/if}
                {#if c.text}
                  <span>{c.text}</span>
                {/if}
              </td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</section>
