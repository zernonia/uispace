<script lang="ts">
  // Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
  // A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.
  import { onMount, untrack } from 'svelte'
  import { createJsonViewer } from '@uispace/core/json-viewer'

  let { data, expand, label }: {
    data: unknown
    expand?: number
    label?: string
  } = $props()

  const controller = createJsonViewer({
    data: untrack(() => data),
    expand: untrack(() => expand),
    label: untrack(() => label),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setExpand(expand))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'json-viewer', controller: controller, agent: {'actions':{'toggle':'Fold or unfold a node: pass its path.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="json-viewer" role="tree" aria-label="JSON" bind:this={root}>
  {#each view.rows as r (r.id)}
    <div data-slot="json-viewer-row" role={r.close ? 'none' : 'treeitem'} aria-expanded={r.branch ? (r.open ? 'true' : 'false') : undefined} style:--depth={r.depth} style:--i={r.i}>
      {#if r.branch}
        <button type="button" data-slot="json-viewer-toggle" aria-label={r.open ? 'Fold' : 'Unfold'} data-open={r.open ? '' : undefined} onclick={() => controller.toggle(r.path)}></button>
      {:else}
        <span data-slot="json-viewer-spacer"></span>
      {/if}
      {#if r.key}
        <span data-slot="json-viewer-key">{r.key}:</span>
      {/if}
      <span data-slot="json-viewer-value" data-type={r.type}>{r.value}</span>
      {#if r.comma}
        <span data-slot="json-viewer-comma">,</span>
      {/if}
    </div>
  {/each}
</div>
