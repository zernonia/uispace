<script lang="ts">
  // Generated from registry/data-list/data-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Label and value pairs for details panels, with a copy button on values marked copyable.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDataList, type DataEntry } from '@uiverse/core/data-list'

  let { items, orientation }: {
    items: DataEntry[]
    orientation?: 'horizontal' | 'vertical'
  } = $props()

  const controller = createDataList({
    items: untrack(() => items),
    orientation: untrack(() => orientation),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setOrientation(orientation))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<dl data-slot="data-list" bind:this={root} data-orientation={state.orientation}>
  {#each state.rows as row (row.id)}
    <div data-slot="data-list-item">
      <dt data-slot="data-list-label">{row.label}</dt>
      <dd data-slot="data-list-value">
        <span>{row.value}</span>
        {#if row.copyable}
          <button type="button" data-slot="data-list-copy" aria-label={row.copied ? 'Copied' : 'Copy ' + row.label} data-copied={row.copied ? '' : undefined} onclick={() => controller.copy(row.id)}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
        {/if}
      </dd>
    </div>
  {/each}
</dl>
