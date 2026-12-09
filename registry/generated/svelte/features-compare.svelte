<script lang="ts">
  // Generated from registry/features-compare/features-compare.spec.mjs: edit the spec, then run `pnpm generate`.
  // You against the usual way: a two-column comparison whose ticks and crosses land row by row, with a switch for only the rows that differ.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFeaturesCompare, type CompareRow } from '@uiverse/core/blocks/features-compare'

  let { heading, subheading, us, them, rows }: {
    heading: string
    subheading?: string
    us?: string
    them?: string
    rows: CompareRow[]
  } = $props()

  const controller = createFeaturesCompare({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    us: untrack(() => us),
    them: untrack(() => them),
    rows: untrack(() => rows),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setUs(us))
  $effect(() => controller.setThem(them))
  $effect(() => controller.setRows(rows))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="features-compare" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
  <div data-slot="features-compare-card">
    <div data-slot="features-compare-bar">
      <label data-slot="features-compare-switch">
        <button type="button" role="switch" aria-checked={state.diff ? 'true' : 'false'} onclick={() => controller.toggle()}><i></i></button>
        Only differences
      </label>
    </div>
    <div data-slot="features-compare-head">
      <span>Feature</span>
      <b data-slot="features-compare-us">{state.us}</b>
      <b>{state.them}</b>
    </div>
    <ul>
      {#each state.rows as r (r.id)}
        <li data-slot="features-compare-row" style:--i={r.i}>
          <span>{r.label}</span>
          <span data-slot="features-compare-mark" data-yes={r.us.yes ? '' : undefined} data-no={r.us.no ? '' : undefined} aria-label={r.us.label}>{r.us.text}</span>
          <span data-slot="features-compare-mark" data-yes={r.them.yes ? '' : undefined} data-no={r.them.no ? '' : undefined} aria-label={r.them.label}>{r.them.text}</span>
        </li>
      {/each}
    </ul>
    {#if state.hidden}
      <p data-slot="features-compare-note">{state.hidden} rows are the same for both.</p>
    {/if}
  </div>
</section>
