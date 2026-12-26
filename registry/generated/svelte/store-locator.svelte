<script lang="ts">
  // Generated from registry/store-locator/store-locator.spec.mjs: edit the spec, then run `pnpm generate`.
  // Find a store: search the list, pick one in the list or on the map and both follow, and see which are open now.
  import { onMount, untrack } from 'svelte'
  import { createStoreLocator, type StoreLocation } from '@uispace/maps/blocks/store-locator'
  import InputGroup from './input-group.svelte'
  import TileMap from './tile-map.svelte'

  let { heading, subheading, stores, query, selected, onselect, class: className }: {
    heading?: string
    subheading?: string
    stores: StoreLocation[]
    query?: string
    selected?: string
    onselect?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createStoreLocator({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    stores: untrack(() => stores),
    query: untrack(() => query),
    selected: untrack(() => selected),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setStores(stores))
  $effect(() => controller.setQuery(query))
  $effect(() => controller.setSelected(selected))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'store-locator', controller: controller, agent: {'actions':{'search':'Filter the stores: pass the search text.','select':'Choose a store, in the list and on the map: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="store-locator" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="store-locator-grid">
    <div data-slot="store-locator-side">
      <InputGroup placeholder="Search by name or street" type="search" value={view.query} onvaluechange={($event) => controller.search($event.value)} />
      <p data-slot="block-note" role="status">{view.count}</p>
      <ul data-slot="store-locator-list">
        {#each view.rows as s (s.id)}
          <li>
            <button type="button" aria-pressed={s.on ? 'true' : 'false'} onclick={() => controller.select(s.id)}>
              <span>
                <b>{s.name}</b>
                <small>{s.address}</small>
                {#if s.tags}
                  <small>{s.tags}</small>
                {/if}
              </span>
              <span data-slot="store-locator-hours" data-open={s.open ? '' : undefined}><b>{s.openText}</b><small>{s.hours}</small></span>
            </button>
          </li>
        {/each}
      </ul>
      {#if view.empty}
        <p data-slot="store-locator-empty">No store matches. Try a street or a neighbourhood.</p>
      {/if}
    </div>
    <TileMap markers={view.markers} selected={view.selected} onselect={($event) => controller.select($event.id)} />
  </div>
</section>
