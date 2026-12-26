'use client'
// Generated from registry/expanding-search/expanding-search.spec.mjs: edit the spec, then run `pnpm generate`.
// A search button that springs open into a field; Escape or leaving it empty closes it, Enter searches.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createExpandingSearch } from '@uispace/core/expanding-search'

export interface ExpandingSearchProps {

  onQuery?: (event: { query: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ExpandingSearch(props: ExpandingSearchProps) {
  const [controller] = useState(() => createExpandingSearch({  }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSearch: props.onQuery })
  })

  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'expanding-search', controller: controller, agent: {'actions':{'open':'Open the search field.','close':'Close the search field.','toggle':'Open the search field, or close it.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="expanding-search" role="search" data-us="" ref={root} data-open={state.open ? '' : undefined} className={props.className}>
      <button type="button" data-slot="expanding-search-button" aria-label={state.open ? 'Close search' : 'Search'} aria-expanded={state.open ? 'true' : 'false'} onClick={() => controller.toggle()}></button>
      <input type="search" data-slot="expanding-search-input" placeholder="Search…" aria-label="Search" tabIndex={state.open ? 0 : -1} />
    </div>
  )
}
