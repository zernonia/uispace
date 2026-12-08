<script lang="ts">
  // Generated from registry/hero-centered/hero-centered.spec.mjs: edit the spec, then run `pnpm generate`.
  // A centred hero: an announcement pill, a headline whose words rise in one after another, a line of copy and two buttons over a soft grid.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHeroCentered, type HeroAction } from '@uiverse/core/blocks/hero-centered'

  let { badge, title, subtitle, primary, secondary, onaction }: {
    badge?: string
    title: string
    subtitle?: string
    primary?: string
    secondary?: string
    onaction?: (event: HeroAction) => void
  } = $props()

  const controller = createHeroCentered({
    badge: untrack(() => badge),
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    onAction: (event) => onaction?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBadge(badge))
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

<section data-slot="hero-centered" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="hero-centered-inner">
    {#if state.badge}
      <span data-slot="hero-centered-badge"><i>New</i>{state.badge}</span>
    {/if}
    <h1 data-slot="hero-centered-title" aria-label={state.title}>
      {#each state.words as w (w.id)}
        <span aria-hidden="true" style:--i={w.index}>{w.word}</span>
      {/each}
    </h1>
    {#if state.subtitle}
      <p data-slot="hero-centered-subtitle">{state.subtitle}</p>
    {/if}
    <div data-slot="hero-centered-actions">
      <button type="button" data-slot="button" data-variant="solid" data-size="lg" onclick={() => controller.act('primary')}>{state.primary}</button>
      {#if state.secondary}
        <button type="button" data-slot="button" data-variant="outline" data-size="lg" onclick={() => controller.act('secondary')}>{state.secondary}</button>
      {/if}
    </div>
  </div>
</section>
