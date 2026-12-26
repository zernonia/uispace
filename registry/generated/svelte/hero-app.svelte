<script lang="ts">
  // Generated from registry/hero-app/hero-app.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero for a phone app: store buttons beside a phone whose screens slide by on their own, pausing under the pointer, with dots to choose one.
  import { onMount, untrack } from 'svelte'
  import { createHeroApp, type PhoneScreen } from '@uispace/core/blocks/hero-app'

  let { heading, subheading, screens, rating, interval, onstore, class: className }: {
    heading: string
    subheading?: string
    screens: PhoneScreen[]
    rating?: string
    interval?: number
    onstore?: (event: { store: 'apple' | 'google' }) => void
    class?: string
  } = $props()

  const controller = createHeroApp({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    screens: untrack(() => screens),
    rating: untrack(() => rating),
    interval: untrack(() => interval),
    onStore: (event) => onstore?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setScreens(screens))
  $effect(() => controller.setRating(rating))
  $effect(() => controller.setInterval(interval))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-app', controller: controller, agent: {'actions':{'show':'Show one phone screen by its index.','store':'Follow a store button: pass \'apple\' or \'google\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-app" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-app-copy">
    <h1>{view.heading}</h1>
    <p>{view.subheading}</p>
    <div data-slot="hero-app-stores">
      <button type="button" data-slot="hero-app-store" data-store="apple" onclick={() => controller.store('apple')}><small>Download on the</small><b>App Store</b></button>
      <button type="button" data-slot="hero-app-store" data-store="google" onclick={() => controller.store('google')}><small>Get it on</small><b>Google Play</b></button>
    </div>
    {#if view.rating}
      <p data-slot="hero-app-rating"><span aria-hidden="true">★★★★★</span>{view.rating}</p>
    {/if}
  </div>
  <div data-slot="hero-app-stage">
    <div data-slot="hero-app-phone" role="group" aria-roledescription="carousel" aria-label="App screens">
      <div data-slot="hero-app-strip" style:--shift={view.shift}>
        {#each view.screens as s (s.id)}
          <div data-slot="hero-app-screen" aria-hidden={s.on ? undefined : 'true'} style:--hue={s.hue}>
            <small>{s.title}</small>
            <b>{s.stat}</b>
            <span>{s.label}</span>
            <div data-slot="hero-app-bars" aria-hidden="true">
              {#each s.bars as b (b.id)}
                <i style:--h={b.h} style:--j={b.j}></i>
              {/each}
            </div>
            <div data-slot="hero-app-rows" aria-hidden="true"><i></i><i></i><i></i></div>
          </div>
        {/each}
      </div>
    </div>
    <div data-slot="hero-app-dots">
      {#each view.dots as d (d.id)}
        <button type="button" aria-label={d.label} aria-current={d.on ? 'true' : undefined} onclick={() => controller.show(d.i)}></button>
      {/each}
    </div>
  </div>
</section>
