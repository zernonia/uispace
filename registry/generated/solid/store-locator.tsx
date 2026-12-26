// Generated from registry/store-locator/store-locator.spec.mjs: edit the spec, then run `pnpm generate`.
// Find a store: search the list, pick one in the list or on the map and both follow, and see which are open now.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createStoreLocator, type StoreLocation } from '@uispace/maps/blocks/store-locator'
import { InputGroup } from './input-group'
import { TileMap } from './tile-map'

export interface StoreLocatorProps {
  heading?: string
  subheading?: string
  stores: StoreLocation[]
  query?: string
  selected?: string
  onSelect?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function StoreLocator(props: StoreLocatorProps) {
  const controller = createStoreLocator({
    heading: props.heading,
    subheading: props.subheading,
    stores: props.stores,
    query: props.query,
    selected: props.selected,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.stores, (value) => controller.setStores(value))
  createEffect(() => props.query, (value) => controller.setQuery(value))
  createEffect(() => props.selected, (value) => controller.setSelected(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'store-locator', controller: controller, agent: {'actions':{'search':'Filter the stores: pass the search text.','select':'Choose a store, in the list and on the map: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="store-locator" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="store-locator-grid">
        <div data-slot="store-locator-side">
          <InputGroup placeholder="Search by name or street" type="search" value={state().query} onValueChange={($event) => controller.search($event.value)} />
          <p data-slot="block-note" role="status">{state().count}</p>
          <ul data-slot="store-locator-list">
            <For each={state().rows} keyed={(s: any) => s.id}>
              {(s$: () => any) => (
                <li>
                  <button type="button" aria-pressed={s$().on ? 'true' : 'false'} onClick={() => controller.select(s$().id)}>
                    <span>
                      <b>{s$().name}</b>
                      <small>{s$().address}</small>
                      <Show when={s$().tags}>
                        <small>{s$().tags}</small>
                      </Show>
                    </span>
                    <span data-slot="store-locator-hours" data-open={s$().open ? '' : undefined}><b>{s$().openText}</b><small>{s$().hours}</small></span>
                  </button>
                </li>
              )}
            </For>
          </ul>
          <Show when={state().empty}>
            <p data-slot="store-locator-empty">No store matches. Try a street or a neighbourhood.</p>
          </Show>
        </div>
        <TileMap markers={state().markers} selected={state().selected} onSelect={($event) => controller.select($event.id)} />
      </div>
    </section>
  )
}
