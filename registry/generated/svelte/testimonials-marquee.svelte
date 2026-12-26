<script lang="ts">
  // Generated from registry/testimonials-marquee/testimonials-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
  // Testimonials in two rows drifting in opposite directions; hovering a row eases it to a stop so a quote can be read.
  import { onMount, untrack } from 'svelte'
  import { createTestimonialsMarquee, type Testimonial } from '@uispace/core/blocks/testimonials-marquee'

  let { title, items, class: className }: {
    title: string
    items: Testimonial[]
    class?: string
  } = $props()

  const controller = createTestimonialsMarquee({
    title: untrack(() => title),
    items: untrack(() => items),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'testimonials-marquee', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="testimonials-marquee" data-block="" data-us="" bind:this={root} class={className}>
  <header data-slot="block-head"><h2>{view.title}</h2></header>
  {#each view.rows as row (row.id)}
    <div data-slot="testimonials-marquee-row" data-row={row.id}>
      <ul data-slot="testimonials-marquee-track">
        {#each row.cards as t (t.key)}
          <li data-slot="testimonials-marquee-card" aria-hidden={t.copy ? 'true' : undefined}>
            <blockquote>{t.quote}</blockquote>
            <footer>
              <span data-slot="testimonials-marquee-avatar" aria-hidden="true">
                {#if t.avatar}
                  <img data-slot="testimonials-marquee-image" alt="" draggable="false" decoding="async" src={t.avatar} />
                {/if}
                {t.initials}
              </span>
              <span><b>{t.name}</b><small>{t.role}</small></span>
            </footer>
          </li>
        {/each}
      </ul>
    </div>
  {/each}
</section>
