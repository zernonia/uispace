'use client'
// Generated from registry/product-card/product-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops when saved, and Add to cart turns into a tick.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createProductCard, type ProductColor } from '@uispace/core/product-card'

import { Radio, RadioGroup } from '@ui-sdk/react/radio'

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
  className?: string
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
    <article data-slot="product-card" data-us="" ref={root} className={props.className} style={{ '--hue': state.hue } as CSSProperties}>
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
        <RadioGroup data-part="product-card-colors" data-variant="swatches" aria-label="Colour" value={state.colorPick} onValueChange={($value: any) => controller.pickColor($value)}>
          {state.colors.map((c) => (
            <Radio key={c.id} aria-label={c.name} style={{ '--hue': c.hue } as CSSProperties} value={c.v}></Radio>
          ))}
          <small>{state.colorName}</small>
        </RadioGroup>
        {state.hasSizes ? (
          <RadioGroup data-part="product-card-sizes" data-variant="tiles" aria-label="Size" data-warn={state.warn ? '' : undefined} value={state.sizePick} onValueChange={($value: any) => controller.pickSize($value)}>
            {state.sizes.map((s) => (
              <Radio key={s.id} value={s.id}>{s.label}</Radio>
            ))}
          </RadioGroup>
        ) : null}
        <button type="button" data-slot="product-card-add" data-added={state.added ? '' : undefined} data-warn={state.warn ? '' : undefined} onClick={() => controller.add()}><span aria-live="polite">{state.addLabel}</span></button>
      </div>
    </article>
  )
}
