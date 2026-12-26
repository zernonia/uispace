// Generated from registry/product-detail/product-detail.spec.mjs: edit the spec, then run `pnpm generate`.
// A product page: thumbnails slide the gallery, colours retint it, sizes are required, and Add to bag sends a dot flying to the bag count.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createProductDetail, type ProductInfo, type ProductShade } from '@uispace/core/blocks/product-detail'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface ProductDetailProps {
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
  onAdd?: (event: { color: string; size: string; qty: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ProductDetail(props: ProductDetailProps) {
  const controller = createProductDetail({
    name: props.name,
    price: props.price,
    compareAt: props.compareAt,
    currency: props.currency,
    description: props.description,
    colors: props.colors,
    sizes: props.sizes,
    details: props.details,
    rating: props.rating,
    reviews: props.reviews,
    onAdd: (event) => props.onAdd?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.name, (value) => controller.setName(value))
  createEffect(() => props.price, (value) => controller.setPrice(value))
  createEffect(() => props.compareAt, (value) => controller.setCompareAt(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.description, (value) => controller.setDescription(value))
  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.sizes, (value) => controller.setSizes(value))
  createEffect(() => props.details, (value) => controller.setDetails(value))
  createEffect(() => props.rating, (value) => controller.setRating(value))
  createEffect(() => props.reviews, (value) => controller.setReviews(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-detail', controller: controller, agent: {'actions':{'shot':'Show one picture by its index.','color':'Choose a colour by its index.','size':'Choose a size: pass it as on the chip.','qty':'Change the quantity: pass 1 to add one, -1 to take one off.','detail':'Open or close a details section: pass its id.','add':'Add to the bag as chosen. A size must be chosen first.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="product-detail" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class} style={{ '--hue': state().hue }}>
      <div data-slot="product-detail-gallery">
        <div data-slot="product-detail-stage" role="group" aria-roledescription="carousel" aria-label="Product photos">
          <div data-slot="product-detail-strip" style={{ '--shift': state().shift }}>
            <For each={state().shots} keyed={(s: any) => s.id}>
              {(s$: () => any) => (
                <div data-slot="product-detail-shot" data-view={s$().s} aria-hidden={s$().on ? undefined : 'true'}>
                  <Show when={s$().image}>
                    <img data-slot="product-detail-image" alt="" draggable="false" decoding="async" src={s$().image} />
                  </Show>
                  <i aria-hidden="true"></i>
                </div>
              )}
            </For>
          </div>
        </div>
        <div data-slot="product-detail-thumbs">
          <For each={state().shots} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <button type="button" data-view={s$().s} aria-current={s$().on ? 'true' : undefined} aria-label={s$().label} onClick={() => controller.shot(s$().i)}>
                <Show when={s$().image}>
                  <img data-slot="product-detail-image" alt="" draggable="false" decoding="async" src={s$().image} />
                </Show>
                <i aria-hidden="true"></i>
              </button>
            )}
          </For>
        </div>
      </div>
      <div data-slot="product-detail-info">
        <div data-slot="product-detail-top">
          <Show when={state().rating}>
            <p data-slot="product-detail-rating">
              <span aria-hidden="true" style={{ '--fill': state().stars }}></span>
              {state().rating}
            </p>
          </Show>
          <span data-slot="product-detail-bag" aria-live="polite" data-full={state().hasBag ? '' : undefined}>
            <i aria-hidden="true"></i>
            <b>{state().bag}</b>
            <span data-slot="sr-only">{' in bag'}</span>
          </span>
        </div>
        <h2>{state().name}</h2>
        <p data-slot="product-detail-price">
          <b>{state().price}</b>
          <Show when={state().compare}>
            <s>{state().compare}</s>
          </Show>
        </p>
        <p data-slot="product-detail-text">{state().description}</p>
        <div data-slot="product-detail-pick">
          <span>{'Colour '}<b>{state().colorName}</b></span>
          <RadioGroup data-part="product-detail-colors" data-variant="swatches" aria-label="Colour" value={state().colorPick} onValueChange={($value: any) => controller.color($value)}>
            <For each={state().colors} keyed={(c: any) => c.name}>
              {(c$: () => any) => (
                <Radio aria-label={c$().label} style={{ '--c': c$().hue }} value={c$().v}></Radio>
              )}
            </For>
          </RadioGroup>
        </div>
        <div data-slot="product-detail-pick">
          <span>
            Size
            <Show when={state().warn}>
              <em role="alert">{' · choose a size'}</em>
            </Show>
          </span>
          <RadioGroup data-part="product-detail-sizes" data-variant="tiles" aria-label="Size" data-warn={state().warn ? '' : undefined} value={state().sizePick} onValueChange={($value: any) => controller.size($value)}>
            <For each={state().sizes} keyed={(s: any) => s.id}>
              {(s$: () => any) => (
                <Radio value={s$().s}>{s$().s}</Radio>
              )}
            </For>
          </RadioGroup>
        </div>
        <div data-slot="product-detail-buy">
          <div data-slot="product-detail-qty">
            <button type="button" aria-label="Fewer" disabled={state().fewest} onClick={() => controller.qty(-1)}>−</button>
            <output aria-label="Quantity">{state().qty}</output>
            <button type="button" aria-label="More" onClick={() => controller.qty(1)}>+</button>
          </div>
          <button type="button" data-slot="product-detail-add" onClick={() => controller.add()}>Add to bag</button>
        </div>
        <div data-slot="product-detail-details">
          <For each={state().details} keyed={(d: any) => d.id}>
            {(d$: () => any) => (
              <div data-open={d$().open ? '' : undefined}>
                <button type="button" aria-expanded={d$().open ? 'true' : 'false'} onClick={() => controller.detail(d$().id)}>{d$().title}<i aria-hidden="true"></i></button>
                <div data-slot="product-detail-more"><p>{d$().text}</p></div>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  )
}
