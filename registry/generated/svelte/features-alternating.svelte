<script lang="ts">
  // Generated from registry/features-alternating/features-alternating.spec.mjs: edit the spec, then run `pnpm generate`.
  // Features in rows that swap sides, words on one side and a picture or a chart on the other, each row sliding in from its own side.
  import { onMount, untrack } from 'svelte'
  import { createFeaturesAlternating, type FeatureRow } from '@uispace/core/blocks/features-alternating'

  let { heading, items, class: className }: {
    heading?: string
    items: FeatureRow[]
    class?: string
  } = $props()

  const controller = createFeaturesAlternating({
    heading: untrack(() => heading),
    items: untrack(() => items),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-alternating', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="features-alternating" data-block="" data-us="" bind:this={root} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2></header>
  {/if}
  <div data-slot="features-alternating-list">
    {#each view.rows as r (r.id)}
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
        {#if r.image}
          <img data-slot="features-alternating-image" draggable="false" decoding="async" src={r.image} alt={r.alt} />
        {:else}
          <div data-slot="features-alternating-art" aria-hidden="true">
            <div data-slot="features-alternating-bars">
              {#each r.bars as b (b.id)}
                <span style:--h={b.h} style:--i={b.i}></span>
              {/each}
            </div>
          </div>
        {/if}
      </article>
    {/each}
  </div>
</section>
