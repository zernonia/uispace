<script lang="ts">
  // Generated from registry/sources/sources.spec.mjs: edit the spec, then run `pnpm generate`.
  // The links an AI answer drew on, folded into “Used 4 sources” with a stack of site badges; they slide in when opened.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSources, type Source } from '@uiverse/core/sources'

  let { items, open }: {
    items: Source[]
    open?: boolean
  } = $props()

  const controller = createSources({
    items: untrack(() => items),
    open: untrack(() => open),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setOpen(open))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="sources" bind:this={root} data-open={state.open ? '' : undefined}>
  <button type="button" data-slot="sources-trigger" aria-expanded={state.open ? 'true' : 'false'} onclick={() => controller.toggle()}>
    <span data-slot="sources-stack" aria-hidden="true">
      {#each state.rows.slice(0, 4) as row (row.id)}
        <i style:--hue={row.hue}>{row.initial}</i>
      {/each}
    </span>
    <span>{state.label}</span>
    <span data-slot="sources-caret" aria-hidden="true"></span>
  </button>
  <div data-slot="sources-panel">
    <ol data-slot="sources-list">
      {#each state.rows as row (row.id)}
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
