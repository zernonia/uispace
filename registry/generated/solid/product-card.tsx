// Generated from registry/product-card/product-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops when saved, and Add to cart turns into a tick.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createProductCard, type ProductColor } from '@uispace/core/product-card'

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
    <article data-slot="product-card" ref={root} style={{ '--hue': state().hue }}>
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
        <div data-slot="product-card-colors" role="radiogroup" aria-label="Colour">
          <For each={state().colors} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <button type="button" role="radio" aria-checked={c$().on ? 'true' : 'false'} aria-label={c$().name} onClick={() => controller.pickColor(c$().i)} style={{ '--hue': c$().hue }}></button>
            )}
          </For>
          <small>{state().colorName}</small>
        </div>
        <Show when={state().hasSizes}>
          <div data-slot="product-card-sizes" role="radiogroup" aria-label="Size" data-warn={state().warn ? '' : undefined}>
            <For each={state().sizes} keyed={(s: any) => s.id}>
              {(s$: () => any) => (
                <button type="button" role="radio" aria-checked={s$().on ? 'true' : 'false'} onClick={() => controller.pickSize(s$().id)}>{s$().label}</button>
              )}
            </For>
          </div>
        </Show>
        <button type="button" data-slot="product-card-add" data-added={state().added ? '' : undefined} data-warn={state().warn ? '' : undefined} onClick={() => controller.add()}><span aria-live="polite">{state().addLabel}</span></button>
      </div>
    </article>
  )
}
