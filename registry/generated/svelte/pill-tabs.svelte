<script lang="ts">
  // Generated from registry/pill-tabs/pill-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
  // Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.
  import { onMount, untrack } from 'svelte'
  import { createPillTabs, type PillTab } from '@uispace/core/pill-tabs'

  let { items, value, onchange }: {
    items: PillTab[]
    value?: string
    onchange?: (event: { item: PillTab }) => void
  } = $props()

  const controller = createPillTabs({
    items: untrack(() => items),
    value: untrack(() => value),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setValue(value))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pill-tabs', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="pill-tabs" role="tablist" bind:this={root}>
  <span data-slot="pill-tabs-hover" aria-hidden="true"></span>
  <span data-slot="pill-tabs-pill" aria-hidden="true"></span>
  {#each view.items as item (item.id)}
    <button type="button" role="tab" data-slot="pill-tabs-tab" data-id={item.id} aria-selected={view.value === item.id ? 'true' : 'false'} onclick={() => controller.select(item.id)}>{item.label}</button>
  {/each}
</div>
