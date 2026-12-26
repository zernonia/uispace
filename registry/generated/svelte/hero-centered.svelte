<script lang="ts">
  // Generated from registry/hero-centered/hero-centered.spec.mjs: edit the spec, then run `pnpm generate`.
  // A centred hero: an announcement pill, a headline whose words rise in one after another, a line of copy and two buttons over a soft grid.
  import { onMount, untrack } from 'svelte'
  import { createHeroCentered, type HeroAction } from '@uispace/core/blocks/hero-centered'

  let { badge, title, subtitle, primary, secondary, onaction, class: className }: {
    badge?: string
    title: string
    subtitle?: string
    primary?: string
    secondary?: string
    onaction?: (event: HeroAction) => void
    class?: string
  } = $props()

  const controller = createHeroCentered({
    badge: untrack(() => badge),
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    onAction: (event) => onaction?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBadge(badge))
  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setSecondary(secondary))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-centered', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-centered" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-centered-inner">
    {#if view.badge}
      <span data-slot="hero-centered-badge"><i>New</i>{view.badge}</span>
    {/if}
    <h1 data-slot="hero-centered-title" aria-label={view.title}>
      {#each view.words as w (w.id)}
        <span aria-hidden="true" style:--i={w.index}>{w.word}</span>
      {/each}
    </h1>
    {#if view.subtitle}
      <p data-slot="hero-centered-subtitle">{view.subtitle}</p>
    {/if}
    <div data-slot="hero-centered-actions">
      <button type="button" data-slot="button" data-variant="solid" data-size="lg" onclick={() => controller.act('primary')}>{view.primary}</button>
      {#if view.secondary}
        <button type="button" data-slot="button" data-variant="outline" data-size="lg" onclick={() => controller.act('secondary')}>{view.secondary}</button>
      {/if}
    </div>
  </div>
</section>
