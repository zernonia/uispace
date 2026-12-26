<script lang="ts">
  // Generated from registry/product-card/product-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops when saved, and Add to cart turns into a tick.
  import { onMount, untrack } from 'svelte'
  import { createProductCard, type ProductColor } from '@uispace/core/product-card'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { name, price, compareAt, currency, colors, sizes, rating, reviews, badge, onadd, class: className }: {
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
    class?: string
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
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-card', controller: controller, agent: {'actions':{'pickColor':'Choose a colour by its index.','pickSize':'Choose a size: pass it as on the chip.','save':'Save the product, or take it off the saved list.','add':'Add the product to the cart as chosen.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<article data-slot="product-card" data-us="" bind:this={root} class={className} style:--hue={view.hue}>
  <div data-slot="product-card-media">
    <div data-slot="product-card-strip" aria-hidden="true" style:--shift={view.shift}>
      {#each view.colors as c (c.id)}
        <span data-slot="product-card-shot" style:--hue={c.hue}>
          {#if c.image}
            <img data-slot="product-card-image" alt="" draggable="false" decoding="async" src={c.image} />
          {/if}
          <i></i>
        </span>
      {/each}
    </div>
    {#if view.badge}
      <span data-slot="product-card-badge">{view.badge}</span>
    {/if}
    <button type="button" data-slot="product-card-save" aria-label={view.saveLabel} aria-pressed={view.saved ? 'true' : 'false'} onclick={() => controller.save()}></button>
  </div>
  <div data-slot="product-card-body">
    <div data-slot="product-card-title">
      <h3>{view.name}</h3>
      {#if view.rating}
        <small>{view.rating} {view.reviews}</small>
      {/if}
    </div>
    <p data-slot="product-card-price">
      <b>{view.price}</b>
      {#if view.was}
        <s>{view.was}</s>
        <em>{view.off}</em>
      {/if}
    </p>
    <RadioGroup data-part="product-card-colors" data-variant="swatches" aria-label="Colour" value={view.colorPick} onValueChange={($value: any) => controller.pickColor($value)}>
      {#each view.colors as c (c.id)}
        <Radio aria-label={c.name} style={`--hue: ${c.hue}`} value={c.v}></Radio>
      {/each}
      <small>{view.colorName}</small>
    </RadioGroup>
    {#if view.hasSizes}
      <RadioGroup data-part="product-card-sizes" data-variant="tiles" aria-label="Size" data-warn={view.warn ? '' : undefined} value={view.sizePick} onValueChange={($value: any) => controller.pickSize($value)}>
        {#each view.sizes as s (s.id)}
          <Radio value={s.id}>{s.label}</Radio>
        {/each}
      </RadioGroup>
    {/if}
    <button type="button" data-slot="product-card-add" data-added={view.added ? '' : undefined} data-warn={view.warn ? '' : undefined} onclick={() => controller.add()}><span aria-live="polite">{view.addLabel}</span></button>
  </div>
</article>
