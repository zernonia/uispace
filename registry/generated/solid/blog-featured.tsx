// Generated from registry/blog-featured/blog-featured.spec.mjs: edit the spec, then run `pnpm generate`.
// A blog front page: one post featured large beside the next few; choosing a side post brings it to the front with a cross-fade.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createBlogFeatured, type FeaturedPost } from '@uispace/core/blocks/blog-featured'

export interface BlogFeaturedProps {
  heading: string
  subheading?: string
  posts: FeaturedPost[]
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function BlogFeatured(props: BlogFeaturedProps) {
  const controller = createBlogFeatured({
    heading: props.heading,
    subheading: props.subheading,
    posts: props.posts,
    onOpen: (event) => props.onOpen?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.posts, (value) => controller.setPosts(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'blog-featured', controller: controller, agent: {'actions':{'feature':'Bring a side post to the front: pass its id.','open':'Open a post: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="blog-featured" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      <div data-slot="blog-featured-grid">
        <For each={state().lead} keyed={(p: any) => p.id}>
          {(p$: () => any) => (
            <article data-slot="blog-featured-lead" style={{ '--hue': p$().hue }}>
              <div data-slot="blog-featured-cover" aria-hidden="true">
                <Show when={p$().image}>
                  <img data-slot="blog-featured-image" alt="" draggable="false" decoding="async" src={p$().image} />
                </Show>
                <i></i>
                <i></i>
                <span>{p$().category}</span>
              </div>
              <p data-slot="blog-featured-meta">{p$().category}{' · '}{p$().date}{' · '}{p$().read}</p>
              <h3>
                <button type="button" data-slot="blog-featured-link" onClick={() => controller.open(p$().id)}>{p$().title}</button>
              </h3>
              <p>{p$().excerpt}</p>
              <p data-slot="blog-featured-author">
                <span aria-hidden="true">
                  <Show when={p$().avatar}>
                    <img data-slot="blog-featured-avatar" alt="" draggable="false" decoding="async" src={p$().avatar} />
                  </Show>
                  {p$().initials}
                </span>
                {p$().author}
              </p>
            </article>
          )}
        </For>
        <ul data-slot="blog-featured-side">
          <For each={state().side} keyed={(p: any) => p.id}>
            {(p$: () => any) => (
              <li style={{ '--hue': p$().hue, '--i': p$().i }}>
                <button type="button" data-slot="blog-featured-item" onClick={() => controller.feature(p$().id)}>
                  <span data-slot="blog-featured-thumb" aria-hidden="true">
                    <Show when={p$().image}>
                      <img data-slot="blog-featured-image" alt="" draggable="false" decoding="async" src={p$().image} />
                    </Show>
                  </span>
                  <span>
                    <small>{p$().category}{' · '}{p$().read}</small>
                    <b>{p$().title}</b>
                  </span>
                </button>
              </li>
            )}
          </For>
        </ul>
      </div>
    </section>
  )
}
