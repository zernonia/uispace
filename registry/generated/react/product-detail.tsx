'use client'
// Generated from registry/product-detail/product-detail.spec.mjs: edit the spec, then run `pnpm generate`.
// A product page: thumbnails slide the gallery, colours retint it, sizes are required, and Add to bag sends a dot flying to the bag count.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createProductDetail, type ProductInfo, type ProductShade } from '@uispace/core/blocks/product-detail'

import { Radio, RadioGroup } from '@ui-sdk/react/radio'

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
  className?: string
}

export function ProductDetail(props: ProductDetailProps) {
  const [controller] = useState(() => createProductDetail({ name: props.name, price: props.price, compareAt: props.compareAt, currency: props.currency, description: props.description, colors: props.colors, sizes: props.sizes, details: props.details, rating: props.rating, reviews: props.reviews }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAdd: props.onAdd })
  })
  useEffect(() => controller.setName(props.name), [controller, props.name])
  useEffect(() => controller.setPrice(props.price), [controller, props.price])
  useEffect(() => controller.setCompareAt(props.compareAt), [controller, props.compareAt])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setDescription(props.description), [controller, props.description])
  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSizes(props.sizes), [controller, props.sizes])
  useEffect(() => controller.setDetails(props.details), [controller, props.details])
  useEffect(() => controller.setRating(props.rating), [controller, props.rating])
  useEffect(() => controller.setReviews(props.reviews), [controller, props.reviews])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'product-detail', controller: controller, agent: {'actions':{'shot':'Show one picture by its index.','color':'Choose a colour by its index.','size':'Choose a size: pass it as on the chip.','qty':'Change the quantity: pass 1 to add one, -1 to take one off.','detail':'Open or close a details section: pass its id.','add':'Add to the bag as chosen. A size must be chosen first.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="product-detail" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className} style={{ '--hue': state.hue } as CSSProperties}>
      <div data-slot="product-detail-gallery">
        <div data-slot="product-detail-stage" role="group" aria-roledescription="carousel" aria-label="Product photos">
          <div data-slot="product-detail-strip" style={{ '--shift': state.shift } as CSSProperties}>
            {state.shots.map((s) => (
              <div key={s.id} data-slot="product-detail-shot" data-view={s.s} aria-hidden={s.on ? undefined : 'true'}>
                {s.image ? (
                  <img data-slot="product-detail-image" alt="" draggable="false" decoding="async" src={s.image} />
                ) : null}
                <i aria-hidden="true"></i>
              </div>
            ))}
          </div>
        </div>
        <div data-slot="product-detail-thumbs">
          {state.shots.map((s) => (
            <button key={s.id} type="button" data-view={s.s} aria-current={s.on ? 'true' : undefined} aria-label={s.label} onClick={() => controller.shot(s.i)}>
              {s.image ? (
                <img data-slot="product-detail-image" alt="" draggable="false" decoding="async" src={s.image} />
              ) : null}
              <i aria-hidden="true"></i>
            </button>
          ))}
        </div>
      </div>
      <div data-slot="product-detail-info">
        <div data-slot="product-detail-top">
          {state.rating ? (
            <p data-slot="product-detail-rating">
              <span aria-hidden="true" style={{ '--fill': state.stars } as CSSProperties}></span>
              {state.rating}
            </p>
          ) : null}
          <span data-slot="product-detail-bag" aria-live="polite" data-full={state.hasBag ? '' : undefined}>
            <i aria-hidden="true"></i>
            <b>{state.bag}</b>
            <span data-slot="sr-only">{' in bag'}</span>
          </span>
        </div>
        <h2>{state.name}</h2>
        <p data-slot="product-detail-price">
          <b>{state.price}</b>
          {state.compare ? (
            <s>{state.compare}</s>
          ) : null}
        </p>
        <p data-slot="product-detail-text">{state.description}</p>
        <div data-slot="product-detail-pick">
          <span>{'Colour '}<b>{state.colorName}</b></span>
          <RadioGroup data-part="product-detail-colors" data-variant="swatches" aria-label="Colour" value={state.colorPick} onValueChange={($value: any) => controller.color($value)}>
            {state.colors.map((c) => (
              <Radio key={c.name} aria-label={c.label} style={{ '--c': c.hue } as CSSProperties} value={c.v}></Radio>
            ))}
          </RadioGroup>
        </div>
        <div data-slot="product-detail-pick">
          <span>
            Size
            {state.warn ? (
              <em role="alert">{' · choose a size'}</em>
            ) : null}
          </span>
          <RadioGroup data-part="product-detail-sizes" data-variant="tiles" aria-label="Size" data-warn={state.warn ? '' : undefined} value={state.sizePick} onValueChange={($value: any) => controller.size($value)}>
            {state.sizes.map((s) => (
              <Radio key={s.id} value={s.s}>{s.s}</Radio>
            ))}
          </RadioGroup>
        </div>
        <div data-slot="product-detail-buy">
          <div data-slot="product-detail-qty">
            <button type="button" aria-label="Fewer" disabled={state.fewest} onClick={() => controller.qty(-1)}>−</button>
            <output aria-label="Quantity">{state.qty}</output>
            <button type="button" aria-label="More" onClick={() => controller.qty(1)}>+</button>
          </div>
          <button type="button" data-slot="product-detail-add" onClick={() => controller.add()}>Add to bag</button>
        </div>
        <div data-slot="product-detail-details">
          {state.details.map((d) => (
            <div key={d.id} data-open={d.open ? '' : undefined}>
              <button type="button" aria-expanded={d.open ? 'true' : 'false'} onClick={() => controller.detail(d.id)}>{d.title}<i aria-hidden="true"></i></button>
              <div data-slot="product-detail-more"><p>{d.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
