<script lang="ts">
  // Generated from registry/flipbook/flipbook.spec.mjs: edit the spec, then run `pnpm generate`.
  // A magazine whose pages fold and curl under your finger. Pull a corner, press a page or use the arrow keys; two pages side by side, or one on a phone.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFlipbook, type FlipPage } from '@uispace/core/flipbook'

  let { pages, page, ratio, label, onpagechange, sheet, class: className }: {
    pages: FlipPage[]
    page?: number
    ratio?: number
    label?: string
    onpagechange?: (event: { page: number; pages: number[] }) => void
    sheet?: Snippet<[FlipPage]>
    class?: string
  } = $props()

  const controller = createFlipbook({
    pages: untrack(() => pages),
    page: untrack(() => page),
    ratio: untrack(() => ratio),
    label: untrack(() => label),
    onPageChange: (event) => onpagechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setPages(pages))
  $effect(() => controller.setPage(page))
  $effect(() => controller.setRatio(ratio))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flipbook', controller: controller, agent: {'actions':{'next':'Turn to the next page.','previous':'Turn back a page.','open':'Open at a page: pass its number, from 0.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="flipbook" data-us="" bind:this={root} aria-label={view.label} class={className}>
  <div data-slot="flipbook-stage">
    {#each view.pages as p (p.id)}
      <article data-slot="flipbook-page" data-index={view.pages.indexOf(p)} data-tinted={p.color ? '' : undefined} data-full={p.image && !p.text ? '' : undefined} style:--tint={p.color ?? ''}>
        {#if sheet}
          {@render sheet(p)}
        {:else}
          {#if p.image}
            <img draggable="false" decoding="async" src={p.image ?? ''} alt={p.alt ?? ''} />
          {/if}
          {#if p.eyebrow || p.title || p.text}
            <div data-slot="flipbook-words">
              {#if p.eyebrow}
                <small>{p.eyebrow ?? ''}</small>
              {/if}
              {#if p.title}
                <h3>{p.title ?? ''}</h3>
              {/if}
              {#if p.text}
                <p>{p.text ?? ''}</p>
              {/if}
            </div>
          {/if}
        {/if}
      </article>
    {/each}
    <div data-slot="flipbook-paper" aria-hidden="true"></div>
    <div data-slot="flipbook-cast" aria-hidden="true"><i></i></div>
    <div data-slot="flipbook-gloss" aria-hidden="true"><i></i></div>
  </div>
  <footer data-slot="flipbook-foot">
    <button type="button" data-slot="flipbook-step" aria-label="Previous page" disabled={view.first} onclick={() => controller.previous()}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m9.500 4-4 4 4 4"></path></svg>
    </button>
    <span aria-hidden="true">{view.place}</span>
    <span data-slot="sr-only" role="status">{view.said}</span>
    <button type="button" data-slot="flipbook-step" aria-label="Next page" disabled={view.final} onclick={() => controller.next()}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6.500 4 4 4-4 4"></path></svg>
    </button>
  </footer>
</section>
