<script lang="ts">
  // Generated from registry/blog-grid/blog-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // Blog posts in a grid with category chips: choosing one lets the other posts go and the rest settle in.
  import { onMount, untrack } from 'svelte'
  import { createBlogGrid, type Post } from '@uispace/core/blocks/blog-grid'

  let { title, subtitle, posts, all, onopen, class: className }: {
    title: string
    subtitle?: string
    posts: Post[]
    all?: string
    onopen?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createBlogGrid({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    posts: untrack(() => posts),
    all: untrack(() => all),
    onOpen: (event) => onopen?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setPosts(posts))
  $effect(() => controller.setAll(all))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'blog-grid', controller: controller, agent: {'actions':{'filter':'Show one category: pass its name as on the chip.','open':'Open a post: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="blog-grid" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="block-head"><h2>{view.title}</h2><p>{view.subtitle}</p></header>
  <div data-slot="blog-grid-chips" role="group" aria-label="Categories">
    {#each view.chips as c (c.id)}
      <button type="button" data-slot="blog-grid-chip" aria-pressed={c.on ? 'true' : 'false'} onclick={() => controller.filter(c.id)}>{c.label}</button>
    {/each}
  </div>
  <ul data-slot="blog-grid-list">
    {#each view.cards as p (p.id)}
      <li data-slot="blog-grid-card" style:--i={p.index} style:--hue={p.hue}>
        <div data-slot="blog-grid-cover" aria-hidden="true">
          {#if p.image}
            <img data-slot="blog-grid-image" alt="" draggable="false" decoding="async" src={p.image} />
          {/if}
          <span>{p.category}</span>
        </div>
        <div data-slot="blog-grid-body">
          <p data-slot="blog-grid-meta">{p.when} · {p.read}</p>
          <h3>
            <button type="button" data-slot="blog-grid-link" onclick={() => controller.open(p.id)}>{p.title}</button>
          </h3>
          <p data-slot="blog-grid-excerpt">{p.excerpt}</p>
          <p data-slot="blog-grid-author">By {p.author}</p>
        </div>
      </li>
    {/each}
  </ul>
</section>
