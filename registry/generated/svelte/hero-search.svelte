<script lang="ts">
  // Generated from registry/hero-search/hero-search.spec.mjs: edit the spec, then run `pnpm generate`.
  // A search-first hero whose placeholder types out example searches until you focus it, with popular searches below that fill it in.
  import { onMount, untrack } from 'svelte'
  import { createHeroSearch } from '@uispace/core/blocks/hero-search'

  let { heading, subheading, examples, popular, button, onsearch, class: className }: {
    heading: string
    subheading?: string
    examples?: string[]
    popular?: string[]
    button?: string
    onsearch?: (event: { query: string }) => void
    class?: string
  } = $props()

  const controller = createHeroSearch({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    examples: untrack(() => examples),
    popular: untrack(() => popular),
    button: untrack(() => button),
    onSearch: (event) => onsearch?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setExamples(examples))
  $effect(() => controller.setPopular(popular))
  $effect(() => controller.setButton(button))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-search', controller: controller, agent: {'actions':{'pick':'Search for something: pass the query.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-search" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <h1>{view.heading}</h1>
  <p data-slot="hero-search-sub">{view.subheading}</p>
  <form data-slot="hero-search-form" role="search">
    <span data-slot="hero-search-icon" aria-hidden="true"></span>
    <input type="search" name="q" aria-label="Search" autocomplete="off" placeholder={view.hint} />
    <button type="submit" data-slot="button" data-variant="solid">{view.button}</button>
  </form>
  <div data-slot="hero-search-popular">
    <span>Popular:</span>
    {#each view.popular as p (p.id)}
      <button type="button" onclick={() => controller.pick(p.q)} style:--i={p.i}>{p.q}</button>
    {/each}
  </div>
  <p data-slot="hero-search-result" aria-live="polite">
    {#if view.searched}
      <span>Searching for “{view.searched}”…</span>
    {/if}
  </p>
</section>
