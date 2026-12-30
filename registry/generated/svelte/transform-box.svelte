<script lang="ts">
  // Generated from registry/transform-box/transform-box.spec.mjs: edit the spec, then run `pnpm generate`.
  // Select, move, resize and rotate items on a board, after react-moveable: eight resize handles and a rotate handle, snapping guides to the other items and the board, and a live size and angle badge.
  import { onMount, untrack } from 'svelte'
  import { createTransformBox, type BoardItem } from '@uispace/core/transform-box'

  let { items, disableSnap, onchange, onselect, class: className }: {
    items: BoardItem[]
    disableSnap?: boolean
    onchange?: (event: { items: BoardItem[] }) => void
    onselect?: (event: { id: string | null }) => void
    class?: string
  } = $props()

  const controller = createTransformBox({
    items: untrack(() => items),
    disableSnap: untrack(() => disableSnap),
    onChange: (event) => onchange?.(event),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setDisableSnap(disableSnap))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'transform-box', controller: controller, agent: {'actions':{'select':'Select an item: pass its id, or null for none.','remove':'Delete the selected item.','duplicate':'Copy the selected item and select the copy.','bringToFront':'Bring the selected item in front of the others.'},'confirm':{'remove':'Delete the selected item.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="transform-box" data-us="" bind:this={root} data-mode={view.mode || undefined} class={className}>
  <div data-slot="transform-box-board" tabindex="-1" role="group" aria-roledescription="design board" aria-label={view.summary}>
    {#each view.items as i (i.id)}
      <div data-slot="transform-box-item" tabindex="0" role="button" data-id={i.id} data-kind={i.kind} aria-pressed={i.selected ? 'true' : 'false'} aria-label={i.aria} style:--x={i.x} style:--y={i.y} style:--w={i.w} style:--h={i.h} style:--rotate={i.rotate} style:--c={i.color} style:--z={i.z}>
        {#if i.kind === 'image'}
          <img alt="" decoding="async" draggable="false" src={i.src} />
        {/if}
        {#if i.kind !== 'image' && i.label}
          <span data-slot="transform-box-label">{i.label}</span>
        {/if}
      </div>
    {/each}
    {#each view.guides as g (g.id)}
      <i data-slot="transform-box-guide" aria-hidden="true" data-axis={g.axis} style:--at={g.pos} style:--from={g.start} style:--size={g.size}></i>
    {/each}
    {#if view.selection}
      <div data-slot="transform-box-frame" aria-hidden="true" style:--x={view.selection?.x ?? '0px'} style:--y={view.selection?.y ?? '0px'} style:--w={view.selection?.w ?? '0px'} style:--h={view.selection?.h ?? '0px'} style:--rotate={view.selection?.rotate ?? '0deg'} style:--counter={view.selection?.counter ?? '0deg'}>
        <span data-slot="transform-box-rotate"></span>
        {#each view.handles as h (h.id)}
          <span data-slot="transform-box-handle" data-handle={h.id} style:--cursor={h.cursor}></span>
        {/each}
        {#if view.badge}
          <span data-slot="transform-box-badge">{view.badge}</span>
        {/if}
      </div>
    {/if}
  </div>
  {#if view.hasSelection}
    <div data-slot="transform-box-toolbar" role="toolbar" aria-label="Selected item">
      <button type="button" data-slot="transform-box-button" aria-label="Duplicate (D)" title="Duplicate (D)" onclick={() => controller.duplicate()}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M8 8h12v12H8z"></path>
          <path d="M16 8V4H4v12h4"></path>
        </svg>
      </button>
      <button type="button" data-slot="transform-box-button" aria-label="Bring to front" title="Bring to front" onclick={() => controller.bringToFront()}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M4 14h10v6H4z"></path>
          <path d="M10 4h10v10H10z"></path>
        </svg>
      </button>
      <button type="button" data-slot="transform-box-button" aria-label="Delete" title="Delete" data-agent-confirm="Delete the selected item." onclick={() => controller.remove()}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M3 6h18"></path>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    </div>
  {/if}
</div>
