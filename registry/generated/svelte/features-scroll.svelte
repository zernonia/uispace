<script lang="ts">
  // Generated from registry/features-scroll/features-scroll.spec.mjs: edit the spec, then run `pnpm generate`.
  // Features told as you scroll: steps pass on one side while a sticky panel on the other cross-fades to the one in the middle of the screen.
  import { onMount, untrack } from 'svelte'
  import { createFeaturesScroll, type ScrollFeature } from '@uispace/core/blocks/features-scroll'

  let { heading, subheading, items, class: className }: {
    heading: string
    subheading?: string
    items: ScrollFeature[]
    class?: string
  } = $props()

  const controller = createFeaturesScroll({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    items: untrack(() => items),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-scroll', controller: controller, agent: {'actions':{'show':'Show one step in the sticky panel by its index.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="features-scroll" data-block="" data-us="" bind:this={root} class={className}>
  <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  <div data-slot="features-scroll-body">
    <ol data-slot="features-scroll-steps">
      {#each view.items as it (it.id)}
        <li data-slot="features-scroll-step" data-index={it.i} data-active={it.on ? '' : undefined}>
          <button type="button" aria-current={it.on ? 'step' : undefined} onclick={() => controller.show(it.i)}><span>{it.n}</span><b>{it.title}</b></button>
          <p>{it.text}</p>
        </li>
      {/each}
    </ol>
    <div data-slot="features-scroll-sticky">
      <div data-slot="features-scroll-panel" aria-hidden="true">
        {#each view.items as it (it.id)}
          <div data-slot="features-scroll-scene" data-active={it.on ? '' : undefined} style:--hue={it.hue}>
            {#if it.image}
              <img alt="" draggable="false" decoding="async" src={it.image} />
            {/if}
            {#if it.plain}
              <i></i>
            {/if}
            {#if it.plain}
              <i></i>
            {/if}
            {#if it.plain}
              <i></i>
            {/if}
            {#if it.stat}
              <b>{it.stat}</b>
            {/if}
            {#if it.plain}
              <span>{it.title}</span>
            {/if}
            <ul>
              {#each it.lines as x (x.id)}
                <li data-tone={x.tone} style:--j={x.j}>
                  <span>{x.label}</span>
                  {#if x.meta}
                    <small>{x.meta}</small>
                  {/if}
                </li>
              {/each}
            </ul>
          </div>
        {/each}
        <span data-slot="features-scroll-progress" style:--p={view.progress}></span>
      </div>
    </div>
  </div>
</section>
