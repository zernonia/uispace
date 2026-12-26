'use client'
// Generated from registry/store-locator/store-locator.spec.mjs: edit the spec, then run `pnpm generate`.
// Find a store: search the list, pick one in the list or on the map and both follow, and see which are open now.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function StoreLocator(props: StoreLocatorProps) {
  const [controller] = useState(() => createStoreLocator({ heading: props.heading, subheading: props.subheading, stores: props.stores, query: props.query, selected: props.selected }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setStores(props.stores), [controller, props.stores])
  useEffect(() => controller.setQuery(props.query), [controller, props.query])
  useEffect(() => controller.setSelected(props.selected), [controller, props.selected])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'store-locator', controller: controller, agent: {'actions':{'search':'Filter the stores: pass the search text.','select':'Choose a store, in the list and on the map: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="store-locator" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="store-locator-grid">
        <div data-slot="store-locator-side">
          <InputGroup placeholder="Search by name or street" type="search" value={state.query} onValueChange={($event) => controller.search($event.value)} />
          <p data-slot="block-note" role="status">{state.count}</p>
          <ul data-slot="store-locator-list">
            {state.rows.map((s) => (
              <li key={s.id}>
                <button type="button" aria-pressed={s.on ? 'true' : 'false'} onClick={() => controller.select(s.id)}>
                  <span>
                    <b>{s.name}</b>
                    <small>{s.address}</small>
                    {s.tags ? (
                      <small>{s.tags}</small>
                    ) : null}
                  </span>
                  <span data-slot="store-locator-hours" data-open={s.open ? '' : undefined}><b>{s.openText}</b><small>{s.hours}</small></span>
                </button>
              </li>
            ))}
          </ul>
          {state.empty ? (
            <p data-slot="store-locator-empty">No store matches. Try a street or a neighbourhood.</p>
          ) : null}
        </div>
        <TileMap markers={state.markers} selected={state.selected} onSelect={($event) => controller.select($event.id)} />
      </div>
    </section>
  )
}
