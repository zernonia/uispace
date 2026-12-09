<script lang="ts">
  // Generated from registry/shortcut-list/shortcut-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // A keyboard shortcut sheet in groups, filtered as you type with the matching words marked.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createShortcutList, type ShortcutGroup } from '@uiverse/core/shortcut-list'

  let { groups, placeholder }: {
    groups: ShortcutGroup[]
    placeholder?: string
  } = $props()

  const controller = createShortcutList({
    groups: untrack(() => groups),
    placeholder: untrack(() => placeholder),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setGroups(groups))
  $effect(() => controller.setPlaceholder(placeholder))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="shortcut-list" bind:this={root}>
  <input type="search" data-slot="shortcut-list-search" placeholder={state.placeholder} aria-label={state.placeholder} />
  {#each state.groups as g (g.id)}
    <section data-slot="shortcut-list-group">
      <h4>{g.label}</h4>
      <ul>
        {#each g.items as it (it.id)}
          <li data-slot="shortcut-list-item" style:--i={it.i}>
            <span>{it.before}<mark>{it.hit}</mark>{it.after}</span>
            <span data-slot="shortcut-list-keys">
              {#each it.keys as k (k.id)}
                <kbd data-slot="kbd">{k.k}</kbd>
              {/each}
            </span>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
  {#if state.none}
    <p data-slot="shortcut-list-empty">No shortcut matches “{state.q}”.</p>
  {/if}
</div>
