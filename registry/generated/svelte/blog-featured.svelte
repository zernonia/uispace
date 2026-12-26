<script lang="ts">
  // Generated from registry/blog-featured/blog-featured.spec.mjs: edit the spec, then run `pnpm generate`.
  // A blog front page: one post featured large beside the next few; choosing a side post brings it to the front with a cross-fade.
  import { onMount, untrack } from 'svelte'
  import { createBlogFeatured, type FeaturedPost } from '@uispace/core/blocks/blog-featured'

  let { heading, subheading, posts, onopen, class: className }: {
    heading: string
    subheading?: string
    posts: FeaturedPost[]
    onopen?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createBlogFeatured({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    posts: untrack(() => posts),
    onOpen: (event) => onopen?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPosts(posts))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'blog-featured', controller: controller, agent: {'actions':{'feature':'Bring a side post to the front: pass its id.','open':'Open a post: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="blog-featured" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  <div data-slot="blog-featured-grid">
    {#each view.lead as p (p.id)}
      <article data-slot="blog-featured-lead" style:--hue={p.hue}>
        <div data-slot="blog-featured-cover" aria-hidden="true">
          {#if p.image}
            <img data-slot="blog-featured-image" alt="" draggable="false" decoding="async" src={p.image} />
          {/if}
          <i></i>
          <i></i>
          <span>{p.category}</span>
        </div>
        <p data-slot="blog-featured-meta">{p.category} · {p.date} · {p.read}</p>
        <h3>
          <button type="button" data-slot="blog-featured-link" onclick={() => controller.open(p.id)}>{p.title}</button>
        </h3>
        <p>{p.excerpt}</p>
        <p data-slot="blog-featured-author">
          <span aria-hidden="true">
            {#if p.avatar}
              <img data-slot="blog-featured-avatar" alt="" draggable="false" decoding="async" src={p.avatar} />
            {/if}
            {p.initials}
          </span>
          {p.author}
        </p>
      </article>
    {/each}
    <ul data-slot="blog-featured-side">
      {#each view.side as p (p.id)}
        <li style:--hue={p.hue} style:--i={p.i}>
          <button type="button" data-slot="blog-featured-item" onclick={() => controller.feature(p.id)}>
            <span data-slot="blog-featured-thumb" aria-hidden="true">
              {#if p.image}
                <img data-slot="blog-featured-image" alt="" draggable="false" decoding="async" src={p.image} />
              {/if}
            </span>
            <span><small>{p.category} · {p.read}</small><b>{p.title}</b></span>
          </button>
        </li>
      {/each}
    </ul>
  </div>
</section>
