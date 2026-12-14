// Generated from registry/product-grid/product-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A shop grid with category chips and a sort; cards lift with a quick-add sliding up and a heart to save, and settle into place when sorted.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createProductGrid, type ShopItem } from '@uispace/core/blocks/product-grid'

export interface ProductGridProps {
  heading: string
  subheading?: string
  items: ShopItem[]
  currency?: string
  onAdd?: (event: { id: string }) => void
}

export function ProductGrid(props: ProductGridProps) {
  const controller = createProductGrid({
    heading: props.heading,
    subheading: props.subheading,
    items: props.items,
    currency: props.currency,
    onAdd: (event) => props.onAdd?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-grid', controller: controller, agent: {'actions':{'cat':'Show one category: pass its id.','sort':'Sort by \'featured\', \'low\' (price, low to high) or \'high\'.','save':'Save a product, or take it off the saved list: pass its id.','add':'Add a product to the cart: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="product-grid" data-block="" ref={root} data-visible={state().visible ? '' : undefined}>
      <header data-slot="product-grid-head">
        <div><h2>{state().heading}</h2><p>{state().subheading}</p></div>
        <div data-slot="product-grid-sort" role="radiogroup" aria-label="Sort">
          <For each={state().sorts} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <button type="button" role="radio" aria-checked={s$().on ? 'true' : 'false'} onClick={() => controller.sort(s$().id)}>{s$().label}</button>
            )}
          </For>
        </div>
      </header>
      <div data-slot="product-grid-bar">
        <div data-slot="product-grid-cats" role="radiogroup" aria-label="Category">
          <For each={state().cats} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <button type="button" role="radio" aria-checked={c$().on ? 'true' : 'false'} onClick={() => controller.cat(c$().id)}>{c$().label}</button>
            )}
          </For>
        </div>
        <small aria-live="polite">{state().count}</small>
      </div>
      <ul data-slot="product-grid-list">
        <For each={state().items} keyed={(x: any) => x.key}>
          {(x$: () => any) => (
            <li data-slot="product-grid-card" style={{ '--i': x$().i, '--hue': x$().hue }}>
              <div data-slot="product-grid-media">
                <Show when={x$().image}>
                  <img data-slot="product-grid-image" alt="" draggable="false" decoding="async" src={x$().image} />
                </Show>
                <i aria-hidden="true"></i>
                <Show when={x$().badge}>
                  <span data-slot="product-grid-badge">{x$().badge}</span>
                </Show>
                <button type="button" data-slot="product-grid-save" aria-pressed={x$().saved ? 'true' : 'false'} aria-label={x$().saveLabel} onClick={() => controller.save(x$().id)}></button>
                <button type="button" data-slot="product-grid-add" data-added={x$().added ? '' : undefined} onClick={() => controller.add(x$().id)}>{x$().addLabel}</button>
              </div>
              <div data-slot="product-grid-body">
                <span>
                  <b>{x$().name}</b>
                  <small>
                    {x$().category}
                    <Show when={x$().stars}>
                      <span>{' · '}{x$().stars}</span>
                    </Show>
                  </small>
                </span>
                <b>{x$().money}</b>
              </div>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
