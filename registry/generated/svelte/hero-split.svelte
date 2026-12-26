<script lang="ts">
  // Generated from registry/hero-split/hero-split.spec.mjs: edit the spec, then run `pnpm generate`.
  // A split hero: copy, a checklist and a call to action on one side; a stack of interface cards on the other that leans toward the pointer.
  import { onMount, untrack } from 'svelte'
  import { createHeroSplit } from '@uispace/core/blocks/hero-split'

  let { title, subtitle, points, cta, image, alt, onaction, class: className }: {
    title: string
    subtitle?: string
    points?: string[]
    cta?: string
    image?: string
    alt?: string
    onaction?: (event: { action: 'primary' }) => void
    class?: string
  } = $props()

  const controller = createHeroSplit({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    points: untrack(() => points),
    cta: untrack(() => cta),
    image: untrack(() => image),
    alt: untrack(() => alt),
    onAction: (event) => onaction?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setPoints(points))
  $effect(() => controller.setCta(cta))
  $effect(() => controller.setImage(image))
  $effect(() => controller.setAlt(alt))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-split', controller: controller, agent: {'actions':{'act':'Follow the call to action.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-split" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-split-layout">
    <div data-slot="hero-split-copy">
      <h1 data-slot="hero-split-title">{view.title}</h1>
      <p data-slot="hero-split-subtitle">{view.subtitle}</p>
      <ul data-slot="hero-split-points">
        {#each view.points as p (p.id)}
          <li style:--i={p.index}>{p.text}</li>
        {/each}
      </ul>
      <button type="button" data-slot="button" data-variant="solid" data-size="lg" onclick={() => controller.act()}>{view.cta}</button>
    </div>
    {#if view.image}
      <img data-slot="hero-split-image" draggable="false" decoding="async" src={view.image} alt={view.alt} />
    {:else}
      <div data-slot="hero-split-art" aria-hidden="true">
        <div data-slot="hero-split-stack">
          <div data-slot="hero-split-card" data-layer="back"></div>
          <div data-slot="hero-split-card" data-layer="mid"><i></i><i></i><i></i></div>
          <div data-slot="hero-split-card" data-layer="front">
            <b>Revenue</b>
            <strong>$48,210</strong>
            <span data-slot="hero-split-spark"></span>
          </div>
        </div>
      </div>
    {/if}
  </div>
</section>
