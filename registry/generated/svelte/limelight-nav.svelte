<script lang="ts">
  // Generated from registry/limelight-nav/limelight-nav.spec.mjs: edit the spec, then run `pnpm generate`.
  // A bar of icon tabs with a lamp over the active one; the lamp and its cone of light glide to whichever you pick.
  import { onMount, untrack } from 'svelte'
  import { createLimelightNav, type LimelightItem } from '@uispace/core/limelight-nav'

  let { items, value, onvaluechange, class: className }: {
    items: LimelightItem[]
    value?: string
    onvaluechange?: (event: { value: string }) => void
    class?: string
  } = $props()

  const controller = createLimelightNav({
    items: untrack(() => items),
    value: untrack(() => value),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setValue(value))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'limelight-nav', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<nav data-slot="limelight-nav" data-us="" bind:this={root} class={className}>
  <span data-slot="limelight-nav-light" aria-hidden="true"></span>
  {#each view.tabs as tab (tab.id)}
    <button type="button" data-slot="limelight-nav-tab" data-id={tab.id} aria-label={tab.label} aria-current={tab.active ? 'page' : undefined} onclick={() => controller.select(tab.id)}>
      <span data-slot="limelight-nav-icon" aria-hidden="true">{tab.icon}</span>
    </button>
  {/each}
</nav>
