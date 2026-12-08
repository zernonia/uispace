<script lang="ts">
  // Generated from registry/breadcrumb/breadcrumb.spec.mjs: edit the spec, then run `pnpm generate`.
  // A trail of links to the current page; long trails fold their middle into an ellipsis.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBreadcrumb, type Crumb } from '@uiverse/core/breadcrumb'

  let { items, max }: {
    items: Crumb[]
    max?: number
  } = $props()

  const controller = createBreadcrumb({
    items: untrack(() => items),
    max: untrack(() => max),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setMax(max))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<nav aria-label="Breadcrumb" data-slot="breadcrumb-nav" bind:this={root}>
  <ol data-slot="breadcrumb">
    {#each state.entries as crumb (crumb.id)}
      <li data-slot="breadcrumb-item">
        {#if crumb.ellipsis}
          <button type="button" data-slot="breadcrumb-ellipsis" aria-label="Show the full path" onclick={() => controller.expand()}>…</button>
        {:else}
          {#if crumb.current}
            <span aria-current="page" data-slot="breadcrumb-page">{crumb.label}</span>
          {:else}
            <a data-slot="breadcrumb-link" href={crumb.href ?? '#'}>{crumb.label}</a>
          {/if}
        {/if}
      </li>
    {/each}
  </ol>
</nav>
