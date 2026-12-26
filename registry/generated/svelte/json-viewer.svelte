<script lang="ts">
  // Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
  // A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.
  import { onMount, untrack } from 'svelte'
  import { createJsonViewer } from '@uispace/core/json-viewer'

  import { Tree, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/svelte/tree'

  let { data, expand, label, class: className }: {
    data: unknown
    expand?: number
    label?: string
    class?: string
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

<div data-slot="json-viewer" data-us="" bind:this={root} class={className}>
  <Tree data-part="json-viewer-tree" aria-label="JSON" mode="none" items={view.items} expanded={view.expanded} onExpandedChange={($value: any) => controller.setExpanded($value)}>
    {#each view.rows as r (r.id)}
      <TreeItem data-part="json-viewer-row" style={`--depth: ${r.depth}; --i: ${r.i}`} value={r.path}>
        <TreeItemLabel data-part="json-viewer-label">
          {#if r.branch}
            <TreeItemIndicator data-part="json-viewer-toggle"></TreeItemIndicator>
          {:else}
            <span data-part="json-viewer-spacer"></span>
          {/if}
          {#if r.key}
            <span data-part="json-viewer-key">{r.key}:</span>
          {/if}
          <span data-part="json-viewer-value" data-type={r.type}>{r.value}</span>
          {#if r.comma}
            <span data-part="json-viewer-comma">,</span>
          {/if}
        </TreeItemLabel>
        {#each r.after as c (c.id)}
          <div data-part="json-viewer-close" aria-hidden="true" style:--depth={c.depth}>
            <span data-part="json-viewer-value" data-type="close">{c.value}</span>
            {#if c.comma}
              <span data-part="json-viewer-comma">,</span>
            {/if}
          </div>
        {/each}
      </TreeItem>
    {/each}
  </Tree>
</div>
