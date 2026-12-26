<script lang="ts">
  // Generated from registry/testimonials-carousel/testimonials-carousel.spec.mjs: edit the spec, then run `pnpm generate`.
  // One big quote at a time, sliding in from the side you are heading; it moves on by itself and pauses while you read.
  import { onMount, untrack } from 'svelte'
  import { createTestimonialsCarousel, type Quote } from '@uispace/core/blocks/testimonials-carousel'

  let { heading, items, interval, class: className }: {
    heading?: string
    items: Quote[]
    interval?: number
    class?: string
  } = $props()

  const controller = createTestimonialsCarousel({
    heading: untrack(() => heading),
    items: untrack(() => items),
    interval: untrack(() => interval),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setInterval(interval))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'testimonials-carousel', controller: controller, agent: {'actions':{'next':'Show the next quote.','prev':'Show the quote before.','show':'Show one quote by its index.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="testimonials-carousel" data-block="" aria-roledescription="carousel" aria-label="Testimonials" data-us="" bind:this={root} data-direction={view.direction} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2></header>
  {/if}
  <div data-slot="testimonials-carousel-stage" aria-live={view.live}>
    {#each view.items as q (q.id)}
      <div data-slot="testimonials-carousel-slide" role="group" aria-roledescription="slide" aria-label={q.label} data-active={q.active ? '' : undefined}>
        <blockquote><p>{q.quote}</p></blockquote>
        <div data-slot="testimonials-carousel-author">
          <span data-slot="testimonials-carousel-avatar" aria-hidden="true">
            {#if q.avatar}
              <img data-slot="testimonials-carousel-image" alt="" draggable="false" decoding="async" src={q.avatar} />
            {/if}
            {q.initials}
          </span>
          <span><strong>{q.name}</strong><span>{q.role}</span></span>
        </div>
      </div>
    {/each}
  </div>
  <div data-slot="testimonials-carousel-controls">
    <button type="button" data-slot="testimonials-carousel-arrow" aria-label="Previous quote" onclick={() => controller.prev()}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
    </button>
    <div data-slot="testimonials-carousel-dots">
      {#each view.items as q (q.id)}
        <button type="button" data-slot="testimonials-carousel-dot" aria-label={q.dot} aria-current={q.active ? 'true' : undefined} onclick={() => controller.show(q.n)}></button>
      {/each}
    </div>
    <button type="button" data-slot="testimonials-carousel-arrow" aria-label="Next quote" onclick={() => controller.next()}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
    </button>
  </div>
</section>
