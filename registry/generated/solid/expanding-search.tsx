// Generated from registry/expanding-search/expanding-search.spec.mjs: edit the spec, then run `pnpm generate`.
// A search button that springs open into a field; Escape or leaving it empty closes it, Enter searches.
import { createSignal, onSettled } from 'solid-js'
import { createExpandingSearch } from '@uispace/core/expanding-search'

export interface ExpandingSearchProps {

  onQuery?: (event: { query: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ExpandingSearch(props: ExpandingSearchProps) {
  const controller = createExpandingSearch({

    onSearch: (event) => props.onQuery?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'expanding-search', controller: controller, agent: {'actions':{'open':'Open the search field.','close':'Close the search field.','toggle':'Open the search field, or close it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="expanding-search" role="search" data-us="" ref={root} data-open={state().open ? '' : undefined} class={props.class}>
      <button type="button" data-slot="expanding-search-button" aria-label={state().open ? 'Close search' : 'Search'} aria-expanded={state().open ? 'true' : 'false'} onClick={() => controller.toggle()}></button>
      <input type="search" data-slot="expanding-search-input" placeholder="Search…" aria-label="Search" tabindex={state().open ? 0 : -1} />
    </div>
  )
}
