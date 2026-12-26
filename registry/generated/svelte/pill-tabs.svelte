<script lang="ts">
  // Generated from registry/pill-tabs/pill-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
  // Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.
  import { onMount, untrack } from 'svelte'
  import { createPillTabs, type PillTab } from '@uispace/core/pill-tabs'

  import { Tabs, TabsList, TabsTab } from '@ui-sdk/svelte/tabs'

  let { items, value, onchange, class: className }: {
    items: PillTab[]
    value?: string
    onchange?: (event: { item: PillTab }) => void
    class?: string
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

<div data-slot="pill-tabs" data-us="" bind:this={root} class={className}>
  <span data-slot="pill-tabs-hover" aria-hidden="true"></span>
  <span data-slot="pill-tabs-pill" aria-hidden="true"></span>
  <Tabs data-part="pill-tabs-root" value={view.value} onValueChange={($value: any) => controller.select($value)}>
    <TabsList data-part="pill-tabs-list">
      {#each view.items as item (item.id)}
        <TabsTab data-part="pill-tabs-tab" data-id={item.id} value={item.id}>{item.label}</TabsTab>
      {/each}
    </TabsList>
  </Tabs>
</div>
