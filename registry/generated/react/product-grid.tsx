'use client'
// Generated from registry/product-grid/product-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A shop grid with category chips and a sort; cards lift with a quick-add sliding up and a heart to save, and settle into place when sorted.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createProductGrid, type ShopItem } from '@uispace/core/blocks/product-grid'

export interface ProductGridProps {
  heading: string
  subheading?: string
  items: ShopItem[]
  currency?: string
  onAdd?: (event: { id: string }) => void
}

export function ProductGrid(props: ProductGridProps) {
  const [controller] = useState(() => createProductGrid({ heading: props.heading, subheading: props.subheading, items: props.items, currency: props.currency }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAdd: props.onAdd })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'product-grid', controller: controller, agent: {'actions':{'cat':'Show one category: pass its id.','sort':'Sort by \'featured\', \'low\' (price, low to high) or \'high\'.','save':'Save a product, or take it off the saved list: pass its id.','add':'Add a product to the cart: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="product-grid" data-block="" ref={root} data-visible={state.visible ? '' : undefined}>
      <header data-slot="product-grid-head">
        <div><h2>{state.heading}</h2><p>{state.subheading}</p></div>
        <div data-slot="product-grid-sort" role="radiogroup" aria-label="Sort">
          {state.sorts.map((s) => (
            <button key={s.id} type="button" role="radio" aria-checked={s.on ? 'true' : 'false'} onClick={() => controller.sort(s.id)}>{s.label}</button>
          ))}
        </div>
      </header>
      <div data-slot="product-grid-bar">
        <div data-slot="product-grid-cats" role="radiogroup" aria-label="Category">
          {state.cats.map((c) => (
            <button key={c.id} type="button" role="radio" aria-checked={c.on ? 'true' : 'false'} onClick={() => controller.cat(c.id)}>{c.label}</button>
          ))}
        </div>
        <small aria-live="polite">{state.count}</small>
      </div>
      <ul data-slot="product-grid-list">
        {state.items.map((x) => (
          <li key={x.key} data-slot="product-grid-card" style={{ '--i': x.i, '--hue': x.hue } as CSSProperties}>
            <div data-slot="product-grid-media">
              {x.image ? (
                <img data-slot="product-grid-image" alt="" draggable="false" decoding="async" src={x.image} />
              ) : null}
              <i aria-hidden="true"></i>
              {x.badge ? (
                <span data-slot="product-grid-badge">{x.badge}</span>
              ) : null}
              <button type="button" data-slot="product-grid-save" aria-pressed={x.saved ? 'true' : 'false'} aria-label={x.saveLabel} onClick={() => controller.save(x.id)}></button>
              <button type="button" data-slot="product-grid-add" data-added={x.added ? '' : undefined} onClick={() => controller.add(x.id)}>{x.addLabel}</button>
            </div>
            <div data-slot="product-grid-body">
              <span>
                <b>{x.name}</b>
                <small>
                  {x.category}
                  {x.stars ? (
                    <span>{' · '}{x.stars}</span>
                  ) : null}
                </small>
              </span>
              <b>{x.money}</b>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
