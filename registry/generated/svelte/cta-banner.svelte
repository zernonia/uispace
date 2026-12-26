<script lang="ts">
  // Generated from registry/cta-banner/cta-banner.spec.mjs: edit the spec, then run `pnpm generate`.
  // A bold call-to-action panel with a glow that follows the pointer, a line of copy and two buttons.
  import { onMount, untrack } from 'svelte'
  import { createCtaBanner } from '@uispace/core/blocks/cta-banner'

  let { title, subtitle, primary, secondary, onaction, class: className }: {
    title: string
    subtitle?: string
    primary?: string
    secondary?: string
    onaction?: (event: { action: 'primary' | 'secondary' }) => void
    class?: string
  } = $props()

  const controller = createCtaBanner({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    onAction: (event) => onaction?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setSecondary(secondary))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-banner', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="cta-banner" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="cta-banner-panel">
    <h2>{view.title}</h2>
    <p>{view.subtitle}</p>
    <div data-slot="cta-banner-actions">
      <button type="button" data-slot="cta-banner-primary" onclick={() => controller.act('primary')}>{view.primary}</button>
      {#if view.secondary}
        <button type="button" data-slot="cta-banner-secondary" onclick={() => controller.act('secondary')}>{view.secondary}</button>
      {/if}
    </div>
  </div>
</section>
