<script lang="ts">
  // Generated from registry/shortcut-list/shortcut-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // A keyboard shortcut sheet in groups, filtered as you type with the matching words marked.
  import { onMount, untrack } from 'svelte'
  import { createShortcutList, type ShortcutGroup } from '@uispace/core/shortcut-list'

  let { groups, placeholder, class: className }: {
    groups: ShortcutGroup[]
    placeholder?: string
    class?: string
  } = $props()

  const controller = createShortcutList({
    groups: untrack(() => groups),
    placeholder: untrack(() => placeholder),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setGroups(groups))
  $effect(() => controller.setPlaceholder(placeholder))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'shortcut-list', controller: controller, agent: {'actions':{'search':'Filter the shortcuts: pass the search text.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="shortcut-list" data-us="" bind:this={root} class={className}>
  <input type="search" data-slot="shortcut-list-search" placeholder={view.placeholder} aria-label={view.placeholder} />
  {#each view.groups as g (g.id)}
    <section data-slot="shortcut-list-group">
      <h3>{g.label}</h3>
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
  {#if view.none}
    <p data-slot="shortcut-list-empty">No shortcut matches “{view.q}”.</p>
  {/if}
</div>
