<script lang="ts">
  // Generated from registry/logos-marquee/logos-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
  // Customer names in a strip that scrolls on its own, fading at both edges and pausing under the pointer.
  import { onMount, untrack } from 'svelte'
  import { createLogosMarquee } from '@uispace/core/blocks/logos-marquee'

  let { heading, logos, duration, class: className }: {
    heading?: string
    logos: string[]
    duration?: number
    class?: string
  } = $props()

  const controller = createLogosMarquee({
    heading: untrack(() => heading),
    logos: untrack(() => logos),
    duration: untrack(() => duration),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setLogos(logos))
  $effect(() => controller.setDuration(duration))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'logos-marquee', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="logos-marquee" data-block="" bind:this={root} class={className} style:--duration={view.duration}>
  {#if view.heading}
    <p data-slot="logos-marquee-heading">{view.heading}</p>
  {/if}
  <div data-slot="logos-marquee-viewport">
    <ul data-slot="logos-marquee-track">
      {#each view.cells as c (c.id)}
        <li data-slot="logos-marquee-logo" aria-hidden={c.copy ? 'true' : undefined}>{c.name}</li>
      {/each}
    </ul>
  </div>
</section>
