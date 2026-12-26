<script lang="ts">
  // Generated from registry/sources/sources.spec.mjs: edit the spec, then run `pnpm generate`.
  // The links an AI answer drew on, folded into “Used 4 sources” with a stack of site badges; they slide in when opened.
  import { onMount, untrack } from 'svelte'
  import { createSources, type Source } from '@uispace/core/sources'

  let { items, open, class: className }: {
    items: Source[]
    open?: boolean
    class?: string
  } = $props()

  const controller = createSources({
    items: untrack(() => items),
    open: untrack(() => open),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setOpen(open))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sources', controller: controller, agent: {'actions':{'toggle':'Unfold the list of sources, or fold it away.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="sources" data-us="" bind:this={root} data-open={view.open ? '' : undefined} class={className}>
  <button type="button" data-slot="sources-trigger" aria-expanded={view.open ? 'true' : 'false'} onclick={() => controller.toggle()}>
    <span data-slot="sources-stack" aria-hidden="true">
      {#each view.rows.slice(0, 4) as row (row.id)}
        <i style:--hue={row.hue}>{row.initial}</i>
      {/each}
    </span>
    <span>{view.label}</span>
    <span data-slot="sources-caret" aria-hidden="true"></span>
  </button>
  <div data-slot="sources-panel">
    <ol data-slot="sources-list">
      {#each view.rows as row (row.id)}
        <li style:--i={row.index}>
          <a data-slot="sources-link" target="_blank" rel="noopener" href={row.url}>
            <i aria-hidden="true" style:--hue={row.hue}>{row.initial}</i>
            <span><b>{row.title}</b><small>{row.host}</small></span>
          </a>
        </li>
      {/each}
    </ol>
  </div>
</div>
