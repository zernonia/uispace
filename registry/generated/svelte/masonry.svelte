<script lang="ts">
  // Generated from registry/masonry/masonry.spec.mjs: edit the spec, then run `pnpm generate`.
  // Photos, notes and cards of any height in even columns, with no gaps. Tiles glide to their new places when you filter, add or resize, and more load as you near the end.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createMasonry, type MasonryItem, type MasonryPack } from '@uispace/core/masonry'

  let { items, columnWidth, maxColumns, gap, pack, label, onendreached, item, class: className }: {
    items: MasonryItem[]
    columnWidth?: number
    maxColumns?: number
    gap?: number
    pack?: MasonryPack
    label?: string
    onendreached?: (event: { count: number }) => void
    item?: Snippet<[MasonryItem]>
    class?: string
  } = $props()

  const controller = createMasonry({
    items: untrack(() => items),
    columnWidth: untrack(() => columnWidth),
    maxColumns: untrack(() => maxColumns),
    gap: untrack(() => gap),
    pack: untrack(() => pack),
    label: untrack(() => label),
    onEndReached: (event) => onendreached?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setColumnWidth(columnWidth))
  $effect(() => controller.setMaxColumns(maxColumns))
  $effect(() => controller.setGap(gap))
  $effect(() => controller.setPack(pack))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'masonry', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="masonry" role="list" data-us="" bind:this={root} aria-label={view.label || undefined} class={className} style:--masonry-min={view.min} style:--masonry-gap={view.gap}>
  {#each view.items as x (x.id)}
    <div data-slot="masonry-item" role="listitem" data-id={x.id}>
      {#if item}
        {@render item(x)}
      {:else}
        <article data-slot="masonry-card" data-tinted={x.color ? '' : undefined} style:--tint={x.color ?? ''}>
          {#if x.image}
            <img data-slot="masonry-image" draggable="false" decoding="async" src={x.image ?? ''} alt={x.alt ?? ''} width={x.width} height={x.height} />
          {/if}
          {#if x.title || x.text || x.meta}
            <div data-slot="masonry-words">
              {#if x.title}
                <b data-slot="masonry-title">{x.title ?? ''}</b>
              {/if}
              {#if x.text}
                <p data-slot="masonry-text">{x.text ?? ''}</p>
              {/if}
              {#if x.meta}
                <small data-slot="masonry-meta">{x.meta ?? ''}</small>
              {/if}
            </div>
          {/if}
          {#if x.href}
            <a data-slot="masonry-link" href={x.href ?? ''} aria-label={x.title ?? x.alt ?? 'Open'}></a>
          {/if}
        </article>
      {/if}
    </div>
  {/each}
  <span data-slot="masonry-end" aria-hidden="true"></span>
</div>
