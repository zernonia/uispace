<script lang="ts">
  // Generated from registry/virtual-list/virtual-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Ten thousand rows of any height, scrolling as smoothly as ten: only those near the view are in the page. Jump to any row, load at either end, or follow the newest.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createVirtualList, type VirtualItem } from '@uispace/core/virtual-list'

  let { items, estimate, show, follow, label, onendreached, item, class: className }: {
    items: VirtualItem[]
    estimate?: number
    show?: string
    follow?: boolean
    label?: string
    onendreached?: (event: { count: number }) => void
    item?: Snippet<[VirtualItem]>
    class?: string
  } = $props()

  const controller = createVirtualList({
    items: untrack(() => items),
    estimate: untrack(() => estimate),
    show: untrack(() => show),
    follow: untrack(() => follow),
    label: untrack(() => label),
    onEndReached: (event) => onendreached?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setEstimate(estimate))
  $effect(() => controller.setShow(show))
  $effect(() => controller.setFollow(follow))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'virtual-list', controller: controller, agent: {'actions':{'jump':'Bring a row into view: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div data-slot="virtual-list" role="region" tabindex="0" data-us="" bind:this={root} aria-label={view.label} class={className}>
  <div data-slot="virtual-list-rows" role="list" style:--tall={view.height}>
    {#each view.rows as r (r.id)}
      <div data-slot="virtual-list-row" role="listitem" data-id={r.id} aria-setsize={r.size} aria-posinset={r.at} style:--y={r.y}>
        {#if item}
          {@render item(r.item)}
        {:else}
          <div data-slot="virtual-list-line">
            {#if r.item.image}
              <img alt="" draggable="false" decoding="async" src={r.item.image ?? ''} />
            {/if}
            <div data-slot="virtual-list-words">
              <span>
                <b>{r.item.title ?? ''}</b>
                {#if r.item.meta}
                  <small>{r.item.meta ?? ''}</small>
                {/if}
              </span>
              {#if r.item.text}
                <p>{r.item.text ?? ''}</p>
              {/if}
            </div>
          </div>
        {/if}
      </div>
    {/each}
  </div>
</div>
