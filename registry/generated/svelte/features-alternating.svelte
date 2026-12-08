<script lang="ts">
  // Generated from registry/features-alternating/features-alternating.spec.mjs: edit the spec, then run `pnpm generate`.
  // Features in rows that swap sides, words on one side and a chart on the other, each row sliding in from its own side.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFeaturesAlternating, type FeatureRow } from '@uiverse/core/blocks/features-alternating'

  let { heading, items }: {
    heading?: string
    items: FeatureRow[]
  } = $props()

  const controller = createFeaturesAlternating({
    heading: untrack(() => heading),
    items: untrack(() => items),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setItems(items))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="features-alternating" data-block bind:this={root}>
  {#if state.heading}
    <header data-slot="block-head"><h2>{state.heading}</h2></header>
  {/if}
  <div data-slot="features-alternating-list">
    {#each state.rows as r (r.id)}
      <article data-slot="features-alternating-row" data-id={r.id} data-flip={r.flip ? '' : undefined} data-visible={r.visible ? '' : undefined}>
        <div data-slot="features-alternating-copy">
          {#if r.eyebrow}
            <p data-slot="features-alternating-eyebrow">{r.eyebrow}</p>
          {/if}
          <h3>{r.title}</h3>
          <p>{r.text}</p>
          <ul>
            {#each r.points as p (p.id)}
              <li>{p.text}</li>
            {/each}
          </ul>
        </div>
        <div data-slot="features-alternating-art" aria-hidden="true">
          <div data-slot="features-alternating-bars">
            {#each r.bars as b (b.id)}
              <span style:--h={b.h} style:--i={b.i}></span>
            {/each}
          </div>
        </div>
      </article>
    {/each}
  </div>
</section>
