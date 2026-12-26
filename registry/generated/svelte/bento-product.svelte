<script lang="ts">
  // Generated from registry/bento-product/bento-product.spec.mjs: edit the spec, then run `pnpm generate`.
  // A bento of product moments: each card carries a fragment of real interface — a number counting up, bars growing, a command palette typing, a list and a feed filling in — as the grid scrolls into view.
  import { onMount, untrack } from 'svelte'
  import { createBentoProduct, type BentoCard } from '@uispace/core/blocks/bento-product'

  let { eyebrow, title, subtitle, cards, class: className }: {
    eyebrow?: string
    title: string
    subtitle?: string
    cards: BentoCard[]
    class?: string
  } = $props()

  const controller = createBentoProduct({
    eyebrow: untrack(() => eyebrow),
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    cards: untrack(() => cards),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setEyebrow(eyebrow))
  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setCards(cards))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'bento-product', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="bento-product" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="bento-product-head">
    {#if view.eyebrow}
      <p data-slot="block-eyebrow">{view.eyebrow}</p>
    {/if}
    <h2>{view.title}</h2>
    {#if view.subtitle}
      <p>{view.subtitle}</p>
    {/if}
  </header>
  <ul data-slot="bento-product-grid">
    {#each view.cards as c (c.id)}
      <li data-slot="bento-product-card" data-kind={c.kind} style:--i={c.index}>
        <div data-slot="bento-product-ui" aria-hidden="true">
          {#if c.kind === 'metric'}
            <div data-slot="bento-product-metric"><b>{c.figure}</b><small>{c.caption}</small></div>
          {/if}
          {#if c.kind === 'bars'}
            <div data-slot="bento-product-bars">
              <div>
                {#each c.bars as b (b.id)}
                  <span data-last={b.last ? '' : undefined} style:--h={b.h} style:--i={b.index}></span>
                {/each}
              </div>
              <small>{c.caption}</small>
            </div>
          {/if}
          {#if c.kind === 'command'}
            <div data-slot="bento-product-command">
              <p data-slot="bento-product-query"><kbd>⌘K</kbd><span>{c.typed}</span><i></i></p>
              <ul>
                {#each c.lines as l (l.id)}
                  <li data-slot="bento-product-line" data-tone={l.tone} style:--i={l.index}>
                    <i aria-hidden="true">{l.avatar}</i>
                    <span>{l.label}</span>
                    {#if l.meta}
                      <small>{l.meta}</small>
                    {/if}
                    <kbd>↵</kbd>
                  </li>
                {/each}
              </ul>
            </div>
          {/if}
          {#if c.kind === 'list' || c.kind === 'activity'}
            <ul data-slot="bento-product-list">
              {#each c.lines as l (l.id)}
                <li data-slot="bento-product-line" data-tone={l.tone} style:--i={l.index}>
                  <i aria-hidden="true">{l.avatar}</i>
                  <span>{l.label}</span>
                  {#if l.meta}
                    <small>{l.meta}</small>
                  {/if}
                </li>
              {/each}
            </ul>
          {/if}
        </div>
        <div data-slot="bento-product-copy">
          {#if c.eyebrow}
            <p data-slot="bento-product-eyebrow">{c.eyebrow}</p>
          {/if}
          <h3>{c.title}</h3>
          <p>{c.text}</p>
        </div>
      </li>
    {/each}
  </ul>
</section>
