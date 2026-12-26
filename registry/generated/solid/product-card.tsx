// Generated from registry/product-card/product-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops when saved, and Add to cart turns into a tick.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createProductCard, type ProductColor } from '@uispace/core/product-card'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface ProductCardProps {
  name: string
  price: number
  compareAt?: number
  currency?: string
  colors: ProductColor[]
  sizes?: string[]
  rating?: number
  reviews?: number
  badge?: string
  onAdd?: (event: { color: string; size: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ProductCard(props: ProductCardProps) {
  const controller = createProductCard({
    name: props.name,
    price: props.price,
    compareAt: props.compareAt,
    currency: props.currency,
    colors: props.colors,
    sizes: props.sizes,
    rating: props.rating,
    reviews: props.reviews,
    badge: props.badge,
    onAdd: (event) => props.onAdd?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['article']

  createEffect(() => props.name, (value) => controller.setName(value))
  createEffect(() => props.price, (value) => controller.setPrice(value))
  createEffect(() => props.compareAt, (value) => controller.setCompareAt(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.sizes, (value) => controller.setSizes(value))
  createEffect(() => props.rating, (value) => controller.setRating(value))
  createEffect(() => props.reviews, (value) => controller.setReviews(value))
  createEffect(() => props.badge, (value) => controller.setBadge(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-card', controller: controller, agent: {'actions':{'pickColor':'Choose a colour by its index.','pickSize':'Choose a size: pass it as on the chip.','save':'Save the product, or take it off the saved list.','add':'Add the product to the cart as chosen.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <article data-slot="product-card" data-us="" ref={root} class={props.class} style={{ '--hue': state().hue }}>
      <div data-slot="product-card-media">
        <div data-slot="product-card-strip" aria-hidden="true" style={{ '--shift': state().shift }}>
          <For each={state().colors} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <span data-slot="product-card-shot" style={{ '--hue': c$().hue }}>
                <Show when={c$().image}>
                  <img data-slot="product-card-image" alt="" draggable="false" decoding="async" src={c$().image} />
                </Show>
                <i></i>
              </span>
            )}
          </For>
        </div>
        <Show when={state().badge}>
          <span data-slot="product-card-badge">{state().badge}</span>
        </Show>
        <button type="button" data-slot="product-card-save" aria-label={state().saveLabel} aria-pressed={state().saved ? 'true' : 'false'} onClick={() => controller.save()}></button>
      </div>
      <div data-slot="product-card-body">
        <div data-slot="product-card-title">
          <h3>{state().name}</h3>
          <Show when={state().rating}>
            <small>{state().rating}{' '}{state().reviews}</small>
          </Show>
        </div>
        <p data-slot="product-card-price">
          <b>{state().price}</b>
          <Show when={state().was}>
            <s>{state().was}</s>
            <em>{state().off}</em>
          </Show>
        </p>
        <RadioGroup data-part="product-card-colors" data-variant="swatches" aria-label="Colour" value={state().colorPick} onValueChange={($value: any) => controller.pickColor($value)}>
          <For each={state().colors} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <Radio aria-label={c$().name} style={{ '--hue': c$().hue }} value={c$().v}></Radio>
            )}
          </For>
          <small>{state().colorName}</small>
        </RadioGroup>
        <Show when={state().hasSizes}>
          <RadioGroup data-part="product-card-sizes" data-variant="tiles" aria-label="Size" data-warn={state().warn ? '' : undefined} value={state().sizePick} onValueChange={($value: any) => controller.pickSize($value)}>
            <For each={state().sizes} keyed={(s: any) => s.id}>
              {(s$: () => any) => (
                <Radio value={s$().id}>{s$().label}</Radio>
              )}
            </For>
          </RadioGroup>
        </Show>
        <button type="button" data-slot="product-card-add" data-added={state().added ? '' : undefined} data-warn={state().warn ? '' : undefined} onClick={() => controller.add()}><span aria-live="polite">{state().addLabel}</span></button>
      </div>
    </article>
  )
}
