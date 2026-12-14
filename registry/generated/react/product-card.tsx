'use client'
// Generated from registry/product-card/product-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops when saved, and Add to cart turns into a tick.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  const [controller] = useState(() => createProductCard({ name: props.name, price: props.price, compareAt: props.compareAt, currency: props.currency, colors: props.colors, sizes: props.sizes, rating: props.rating, reviews: props.reviews, badge: props.badge }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['article']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAdd: props.onAdd })
  })
  useEffect(() => controller.setName(props.name), [controller, props.name])
  useEffect(() => controller.setPrice(props.price), [controller, props.price])
  useEffect(() => controller.setCompareAt(props.compareAt), [controller, props.compareAt])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSizes(props.sizes), [controller, props.sizes])
  useEffect(() => controller.setRating(props.rating), [controller, props.rating])
  useEffect(() => controller.setReviews(props.reviews), [controller, props.reviews])
  useEffect(() => controller.setBadge(props.badge), [controller, props.badge])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'product-card', controller: controller, agent: {'actions':{'pickColor':'Choose a colour by its index.','pickSize':'Choose a size: pass it as on the chip.','save':'Save the product, or take it off the saved list.','add':'Add the product to the cart as chosen.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <article data-slot="product-card" ref={root} style={{ '--hue': state.hue } as CSSProperties}>
      <div data-slot="product-card-media">
        <div data-slot="product-card-strip" aria-hidden="true" style={{ '--shift': state.shift } as CSSProperties}>
          {state.colors.map((c) => (
            <span key={c.id} data-slot="product-card-shot" style={{ '--hue': c.hue } as CSSProperties}>
              {c.image ? (
                <img data-slot="product-card-image" alt="" draggable="false" decoding="async" src={c.image} />
              ) : null}
              <i></i>
            </span>
          ))}
        </div>
        {state.badge ? (
          <span data-slot="product-card-badge">{state.badge}</span>
        ) : null}
        <button type="button" data-slot="product-card-save" aria-label={state.saveLabel} aria-pressed={state.saved ? 'true' : 'false'} onClick={() => controller.save()}></button>
      </div>
      <div data-slot="product-card-body">
        <div data-slot="product-card-title">
          <h3>{state.name}</h3>
          {state.rating ? (
            <small>{state.rating}{' '}{state.reviews}</small>
          ) : null}
        </div>
        <p data-slot="product-card-price">
          <b>{state.price}</b>
          {state.was ? (
            <>
              <s>{state.was}</s>
              <em>{state.off}</em>
            </>
          ) : null}
        </p>
        <div data-slot="product-card-colors" role="radiogroup" aria-label="Colour">
          {state.colors.map((c) => (
            <button key={c.id} type="button" role="radio" aria-checked={c.on ? 'true' : 'false'} aria-label={c.name} onClick={() => controller.pickColor(c.i)} style={{ '--hue': c.hue } as CSSProperties}></button>
          ))}
          <small>{state.colorName}</small>
        </div>
        {state.hasSizes ? (
          <div data-slot="product-card-sizes" role="radiogroup" aria-label="Size" data-warn={state.warn ? '' : undefined}>
            {state.sizes.map((s) => (
              <button key={s.id} type="button" role="radio" aria-checked={s.on ? 'true' : 'false'} onClick={() => controller.pickSize(s.id)}>{s.label}</button>
            ))}
          </div>
        ) : null}
        <button type="button" data-slot="product-card-add" data-added={state.added ? '' : undefined} data-warn={state.warn ? '' : undefined} onClick={() => controller.add()}><span aria-live="polite">{state.addLabel}</span></button>
      </div>
    </article>
  )
}
