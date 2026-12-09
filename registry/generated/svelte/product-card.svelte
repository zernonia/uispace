<script lang="ts">
  // Generated from registry/product-card/product-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops when saved, and Add to cart turns into a tick.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createProductCard, type ProductColor } from '@uiverse/core/product-card'

  let { name, price, compareAt, currency, colors, sizes, rating, reviews, badge, onadd }: {
    name: string
    price: number
    compareAt?: number
    currency?: string
    colors: ProductColor[]
    sizes?: string[]
    rating?: number
    reviews?: number
    badge?: string
    onadd?: (event: { color: string; size: string }) => void
  } = $props()

  const controller = createProductCard({
    name: untrack(() => name),
    price: untrack(() => price),
    compareAt: untrack(() => compareAt),
    currency: untrack(() => currency),
    colors: untrack(() => colors),
    sizes: untrack(() => sizes),
    rating: untrack(() => rating),
    reviews: untrack(() => reviews),
    badge: untrack(() => badge),
    onAdd: (event) => onadd?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setName(name))
  $effect(() => controller.setPrice(price))
  $effect(() => controller.setCompareAt(compareAt))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSizes(sizes))
  $effect(() => controller.setRating(rating))
  $effect(() => controller.setReviews(reviews))
  $effect(() => controller.setBadge(badge))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<article data-slot="product-card" bind:this={root} style:--hue={state.hue}>
  <div data-slot="product-card-media">
    <div data-slot="product-card-strip" aria-hidden="true" style:--shift={state.shift}>
      {#each state.colors as c (c.id)}
        <span data-slot="product-card-shot" style:--hue={c.hue}><i></i></span>
      {/each}
    </div>
    {#if state.badge}
      <span data-slot="product-card-badge">{state.badge}</span>
    {/if}
    <button type="button" data-slot="product-card-save" aria-label={state.saveLabel} aria-pressed={state.saved ? 'true' : 'false'} onclick={() => controller.save()}></button>
  </div>
  <div data-slot="product-card-body">
    <div data-slot="product-card-title">
      <h3>{state.name}</h3>
      {#if state.rating}
        <small>{state.rating} {state.reviews}</small>
      {/if}
    </div>
    <p data-slot="product-card-price">
      <b>{state.price}</b>
      {#if state.was}
        <s>{state.was}</s>
        <em>{state.off}</em>
      {/if}
    </p>
    <div data-slot="product-card-colors" role="radiogroup" aria-label="Colour">
      {#each state.colors as c (c.id)}
        <button type="button" role="radio" aria-checked={c.on ? 'true' : 'false'} aria-label={c.name} onclick={() => controller.pickColor(c.i)} style:--hue={c.hue}></button>
      {/each}
      <small>{state.colorName}</small>
    </div>
    {#if state.hasSizes}
      <div data-slot="product-card-sizes" role="radiogroup" aria-label="Size" data-warn={state.warn ? '' : undefined}>
        {#each state.sizes as s (s.id)}
          <button type="button" role="radio" aria-checked={s.on ? 'true' : 'false'} onclick={() => controller.pickSize(s.id)}>{s.label}</button>
        {/each}
      </div>
    {/if}
    <button type="button" data-slot="product-card-add" data-added={state.added ? '' : undefined} data-warn={state.warn ? '' : undefined} onclick={() => controller.add()}><span aria-live="polite">{state.addLabel}</span></button>
  </div>
</article>
