<script lang="ts">
  // Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
  // Right-click, long-press or Shift+F10 on an area for a menu at the pointer; arrows, Enter and Escape work.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'

  let { items, onselect, children, class: className }: {
    items?: MenuEntry[]
    onselect?: (event: { item: MenuEntry }) => void
    children?: Snippet
    class?: string
  } = $props()

  const controller = createContextMenu({
    items: untrack(() => items),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'context-menu', controller: controller, agent: {'actions':{'select':'Choose a menu item: pass its id.','close':'Close the menu.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="context-menu" data-us="" bind:this={root} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="context-menu-target" tabindex="0" aria-haspopup="menu">{@render children?.()}</div>
  {#if view.open}
    <div role="menu" tabindex="-1" data-slot="context-menu-content" style:--menu-x={view.x + 'px'} style:--menu-y={view.y + 'px'}>
      {#each view.rows as row (row.id)}
        <div role="none" data-slot="context-menu-row">
          {#if row.separator}
            <div role="separator" data-slot="context-menu-separator"></div>
          {:else}
            <button type="button" role="menuitem" tabindex="-1" data-slot="context-menu-item" data-highlighted={row.highlighted ? '' : undefined} data-danger={row.danger ? '' : undefined} disabled={row.disabled} onclick={() => controller.select(row.id)} onpointerenter={() => controller.hover(row.id)}>
              <span>{row.label ?? ''}</span>
              {#if row.shortcut}
                <kbd data-slot="context-menu-shortcut">{row.shortcut ?? ''}</kbd>
              {/if}
            </button>
          {/if}
        </div>
      {/each}
    </div>
  {/if}
</div>
