<script lang="ts">
  // Generated from registry/shop-cart/shop-cart.spec.mjs: edit the spec, then run `pnpm generate`.
  // A product card beside the cart: Add to cart puts the chosen colour and size in the order summary.
  import { onMount, untrack } from 'svelte'
  import { createShopCart, type ProductColor, type OrderLine } from '@uispace/core/blocks/shop-cart'
  import ProductCard from './product-card.svelte'
  import OrderSummary from './order-summary.svelte'

  let { heading, subheading, name, price, compareAt, colors, sizes, rating, reviews, badge, lines, freeOver, onadd, oncheckout, class: className }: {
    heading?: string
    subheading?: string
    name: string
    price: number
    compareAt?: number
    colors: ProductColor[]
    sizes?: string[]
    rating?: number
    reviews?: number
    badge?: string
    lines?: OrderLine[]
    freeOver?: number
    onadd?: (event: { color: string; size: string }) => void
    oncheckout?: (event: { total: number }) => void
    class?: string
  } = $props()

  const controller = createShopCart({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    name: untrack(() => name),
    price: untrack(() => price),
    compareAt: untrack(() => compareAt),
    colors: untrack(() => colors),
    sizes: untrack(() => sizes),
    rating: untrack(() => rating),
    reviews: untrack(() => reviews),
    badge: untrack(() => badge),
    lines: untrack(() => lines),
    freeOver: untrack(() => freeOver),
    onAdd: (event) => onadd?.(event),
    onCheckout: (event) => oncheckout?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setName(name))
  $effect(() => controller.setPrice(price))
  $effect(() => controller.setCompareAt(compareAt))
  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSizes(sizes))
  $effect(() => controller.setRating(rating))
  $effect(() => controller.setReviews(reviews))
  $effect(() => controller.setBadge(badge))
  $effect(() => controller.setLines(lines))
  $effect(() => controller.setFreeOver(freeOver))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'shop-cart', controller: controller, agent: {'actions':{'add':'Put the product in the cart: pass the colour and the size.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="shop-cart" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="shop-cart-grid">
    <ProductCard name={view.name} price={view.price} compareAt={view.compareAt} colors={view.colors} sizes={view.sizes} rating={view.rating} reviews={view.reviews} badge={view.badge} onadd={($event) => controller.add($event.color, $event.size)} />
    <OrderSummary lines={view.lines} freeOver={view.freeOver} oncheckout={($event) => controller.checkout($event.total)} />
  </div>
</section>
