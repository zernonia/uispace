<script lang="ts">
  // Generated from registry/cta-banner/cta-banner.spec.mjs: edit the spec, then run `pnpm generate`.
  // A bold call-to-action panel with a glow that follows the pointer, a line of copy and two buttons.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCtaBanner } from '@uiverse/core/blocks/cta-banner'

  let { title, subtitle, primary, secondary, onaction }: {
    title: string
    subtitle?: string
    primary?: string
    secondary?: string
    onaction?: (event: { action: 'primary' | 'secondary' }) => void
  } = $props()

  const controller = createCtaBanner({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    onAction: (event) => onaction?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setSecondary(secondary))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="cta-banner" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="cta-banner-panel">
    <h2>{state.title}</h2>
    <p>{state.subtitle}</p>
    <div data-slot="cta-banner-actions">
      <button type="button" data-slot="cta-banner-primary" onclick={() => controller.act('primary')}>{state.primary}</button>
      {#if state.secondary}
        <button type="button" data-slot="cta-banner-secondary" onclick={() => controller.act('secondary')}>{state.secondary}</button>
      {/if}
    </div>
  </div>
</section>
