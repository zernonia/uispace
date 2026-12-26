<script lang="ts">
  // Generated from registry/product-detail/product-detail.spec.mjs: edit the spec, then run `pnpm generate`.
  // A product page: thumbnails slide the gallery, colours retint it, sizes are required, and Add to bag sends a dot flying to the bag count.
  import { onMount, untrack } from 'svelte'
  import { createProductDetail, type ProductInfo, type ProductShade } from '@uispace/core/blocks/product-detail'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { name, price, compareAt, currency, description, colors, sizes, details, rating, reviews, onadd, class: className }: {
    name: string
    price: number
    compareAt?: number
    currency?: string
    description: string
    colors: ProductShade[]
    sizes: string[]
    details?: ProductInfo[]
    rating?: number
    reviews?: number
    onadd?: (event: { color: string; size: string; qty: number }) => void
    class?: string
  } = $props()

  const controller = createProductDetail({
    name: untrack(() => name),
    price: untrack(() => price),
    compareAt: untrack(() => compareAt),
    currency: untrack(() => currency),
    description: untrack(() => description),
    colors: untrack(() => colors),
    sizes: untrack(() => sizes),
    details: untrack(() => details),
    rating: untrack(() => rating),
    reviews: untrack(() => reviews),
    onAdd: (event) => onadd?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setName(name))
  $effect(() => controller.setPrice(price))
  $effect(() => controller.setCompareAt(compareAt))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setDescription(description))
  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSizes(sizes))
  $effect(() => controller.setDetails(details))
  $effect(() => controller.setRating(rating))
  $effect(() => controller.setReviews(reviews))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-detail', controller: controller, agent: {'actions':{'shot':'Show one picture by its index.','color':'Choose a colour by its index.','size':'Choose a size: pass it as on the chip.','qty':'Change the quantity: pass 1 to add one, -1 to take one off.','detail':'Open or close a details section: pass its id.','add':'Add to the bag as chosen. A size must be chosen first.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="product-detail" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className} style:--hue={view.hue}>
  <div data-slot="product-detail-gallery">
    <div data-slot="product-detail-stage" role="group" aria-roledescription="carousel" aria-label="Product photos">
      <div data-slot="product-detail-strip" style:--shift={view.shift}>
        {#each view.shots as s (s.id)}
          <div data-slot="product-detail-shot" data-view={s.s} aria-hidden={s.on ? undefined : 'true'}>
            {#if s.image}
              <img data-slot="product-detail-image" alt="" draggable="false" decoding="async" src={s.image} />
            {/if}
            <i aria-hidden="true"></i>
          </div>
        {/each}
      </div>
    </div>
    <div data-slot="product-detail-thumbs">
      {#each view.shots as s (s.id)}
        <button type="button" data-view={s.s} aria-current={s.on ? 'true' : undefined} aria-label={s.label} onclick={() => controller.shot(s.i)}>
          {#if s.image}
            <img data-slot="product-detail-image" alt="" draggable="false" decoding="async" src={s.image} />
          {/if}
          <i aria-hidden="true"></i>
        </button>
      {/each}
    </div>
  </div>
  <div data-slot="product-detail-info">
    <div data-slot="product-detail-top">
      {#if view.rating}
        <p data-slot="product-detail-rating">
          <span aria-hidden="true" style:--fill={view.stars}></span>
          {view.rating}
        </p>
      {/if}
      <span data-slot="product-detail-bag" aria-live="polite" data-full={view.hasBag ? '' : undefined}>
        <i aria-hidden="true"></i>
        <b>{view.bag}</b>
        <span data-slot="sr-only"> in bag</span>
      </span>
    </div>
    <h2>{view.name}</h2>
    <p data-slot="product-detail-price">
      <b>{view.price}</b>
      {#if view.compare}
        <s>{view.compare}</s>
      {/if}
    </p>
    <p data-slot="product-detail-text">{view.description}</p>
    <div data-slot="product-detail-pick">
      <span>Colour <b>{view.colorName}</b></span>
      <RadioGroup data-part="product-detail-colors" data-variant="swatches" aria-label="Colour" value={view.colorPick} onValueChange={($value: any) => controller.color($value)}>
        {#each view.colors as c (c.name)}
          <Radio aria-label={c.label} style={`--c: ${c.hue}`} value={c.v}></Radio>
        {/each}
      </RadioGroup>
    </div>
    <div data-slot="product-detail-pick">
      <span>
        Size
        {#if view.warn}
          <em role="alert"> · choose a size</em>
        {/if}
      </span>
      <RadioGroup data-part="product-detail-sizes" data-variant="tiles" aria-label="Size" data-warn={view.warn ? '' : undefined} value={view.sizePick} onValueChange={($value: any) => controller.size($value)}>
        {#each view.sizes as s (s.id)}
          <Radio value={s.s}>{s.s}</Radio>
        {/each}
      </RadioGroup>
    </div>
    <div data-slot="product-detail-buy">
      <div data-slot="product-detail-qty">
        <button type="button" aria-label="Fewer" disabled={view.fewest} onclick={() => controller.qty(-1)}>−</button>
        <output aria-label="Quantity">{view.qty}</output>
        <button type="button" aria-label="More" onclick={() => controller.qty(1)}>+</button>
      </div>
      <button type="button" data-slot="product-detail-add" onclick={() => controller.add()}>Add to bag</button>
    </div>
    <div data-slot="product-detail-details">
      {#each view.details as d (d.id)}
        <div data-open={d.open ? '' : undefined}>
          <button type="button" aria-expanded={d.open ? 'true' : 'false'} onclick={() => controller.detail(d.id)}>{d.title}<i aria-hidden="true"></i></button>
          <div data-slot="product-detail-more"><p>{d.text}</p></div>
        </div>
      {/each}
    </div>
  </div>
</section>
