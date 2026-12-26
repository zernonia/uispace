<script lang="ts">
  // Generated from registry/features-compare/features-compare.spec.mjs: edit the spec, then run `pnpm generate`.
  // You against the usual way: a two-column comparison whose ticks and crosses land row by row, with a switch for only the rows that differ.
  import { onMount, untrack } from 'svelte'
  import { createFeaturesCompare, type CompareRow } from '@uispace/core/blocks/features-compare'

  let { heading, subheading, us, them, rows, class: className }: {
    heading: string
    subheading?: string
    us?: string
    them?: string
    rows: CompareRow[]
    class?: string
  } = $props()

  const controller = createFeaturesCompare({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    us: untrack(() => us),
    them: untrack(() => them),
    rows: untrack(() => rows),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setUs(us))
  $effect(() => controller.setThem(them))
  $effect(() => controller.setRows(rows))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-compare', controller: controller, agent: {'actions':{'toggle':'Show only the rows that differ, or every row again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="features-compare" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  <div data-slot="features-compare-card">
    <div data-slot="features-compare-bar">
      <label data-slot="features-compare-switch">
        <button type="button" role="switch" aria-label="Only differences" aria-checked={view.diff ? 'true' : 'false'} onclick={() => controller.toggle()}><i></i></button>
        Only differences
      </label>
    </div>
    <div data-slot="features-compare-head">
      <span>Feature</span>
      <b data-slot="features-compare-us">{view.us}</b>
      <b>{view.them}</b>
    </div>
    <ul>
      {#each view.rows as r (r.id)}
        <li data-slot="features-compare-row" style:--i={r.i}>
          <span>{r.label}</span>
          <span data-slot="features-compare-mark" role="img" data-yes={r.us.yes ? '' : undefined} data-no={r.us.no ? '' : undefined} aria-label={r.us.label}>{r.us.text}</span>
          <span data-slot="features-compare-mark" role="img" data-yes={r.them.yes ? '' : undefined} data-no={r.them.no ? '' : undefined} aria-label={r.them.label}>{r.them.text}</span>
        </li>
      {/each}
    </ul>
    {#if view.hidden}
      <p data-slot="features-compare-note">{view.hidden} rows are the same for both.</p>
    {/if}
  </div>
</section>
