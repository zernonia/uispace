<script lang="ts">
  // Generated from registry/data-list/data-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Label and value pairs for details panels, with a copy button on values marked copyable.
  import { onMount, untrack } from 'svelte'
  import { createDataList, type DataEntry } from '@uispace/core/data-list'

  let { items, orientation, class: className }: {
    items: DataEntry[]
    orientation?: 'horizontal' | 'vertical'
    class?: string
  } = $props()

  const controller = createDataList({
    items: untrack(() => items),
    orientation: untrack(() => orientation),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setOrientation(orientation))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'data-list', controller: controller, agent: {'actions':{'copy':'Copy a value: pass the row id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<dl data-slot="data-list" data-us="" bind:this={root} data-orientation={view.orientation} class={className}>
  {#each view.rows as row (row.id)}
    <div data-slot="data-list-item">
      <dt data-slot="data-list-label">{row.label}</dt>
      <dd data-slot="data-list-value" data-tone={row.tone}>
        <span>{row.value}</span>
        {#if row.copyable}
          <button type="button" data-slot="data-list-copy" aria-label={row.copied ? 'Copied' : 'Copy ' + row.label} data-copied={row.copied ? '' : undefined} onclick={() => controller.copy(row.id)}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
        {/if}
      </dd>
    </div>
  {/each}
</dl>
