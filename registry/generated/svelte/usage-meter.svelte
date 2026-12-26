<script lang="ts">
  // Generated from registry/usage-meter/usage-meter.spec.mjs: edit the spec, then run `pnpm generate`.
  // Plan usage: a meter per limit that fills as it scrolls in, turning amber near the limit and red past it, with what is left and when it resets.
  import { onMount, untrack } from 'svelte'
  import { createUsageMeter, type Usage } from '@uispace/core/usage-meter'

  let { items, plan, resets, onupgrade, class: className }: {
    items: Usage[]
    plan?: string
    resets?: string
    onupgrade?: (event: Record<string, never>) => void
    class?: string
  } = $props()

  const controller = createUsageMeter({
    items: untrack(() => items),
    plan: untrack(() => plan),
    resets: untrack(() => resets),
    onUpgrade: (event) => onupgrade?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setPlan(plan))
  $effect(() => controller.setResets(resets))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'usage-meter', controller: controller, agent: {'actions':{'upgrade':'Follow the Upgrade button.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="usage-meter" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="usage-meter-head">
    <div>
      <h3>{view.plan}</h3>
      {#if view.resets}
        <small>{view.resets}</small>
      {/if}
    </div>
    {#if view.warn}
      <button type="button" data-slot="button" data-variant="solid" data-size="sm" onclick={() => controller.upgrade()}>Upgrade</button>
    {/if}
  </header>
  <ul>
    {#each view.items as u (u.id)}
      <li data-slot="usage-meter-item" data-level={u.level} style:--pct={u.pct} style:--i={u.i}>
        <div data-slot="usage-meter-row"><b>{u.label}</b><span>{u.text}</span></div>
        <div data-slot="usage-meter-track" role="meter" aria-valuemin="0" aria-valuemax={u.limit} aria-valuenow={u.used} aria-label={u.label}><span data-slot="usage-meter-fill"></span></div>
        <small>{u.left}</small>
      </li>
    {/each}
  </ul>
</section>
