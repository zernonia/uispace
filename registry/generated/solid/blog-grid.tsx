// Generated from registry/blog-grid/blog-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// Blog posts in a grid with category chips: choosing one lets the other posts go and the rest settle in.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createBlogGrid, type Post } from '@uispace/core/blocks/blog-grid'

export interface BlogGridProps {
  title: string
  subtitle?: string
  posts: Post[]
  all?: string
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function BlogGrid(props: BlogGridProps) {
  const controller = createBlogGrid({
    title: props.title,
    subtitle: props.subtitle,
    posts: props.posts,
    all: props.all,
    onOpen: (event) => props.onOpen?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.posts, (value) => controller.setPosts(value))
  createEffect(() => props.all, (value) => controller.setAll(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'blog-grid', controller: controller, agent: {'actions':{'filter':'Show one category: pass its name as on the chip.','open':'Open a post: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="blog-grid" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="block-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
      <div data-slot="blog-grid-chips" role="group" aria-label="Categories">
        <For each={state().chips} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <button type="button" data-slot="blog-grid-chip" aria-pressed={c$().on ? 'true' : 'false'} onClick={() => controller.filter(c$().id)}>{c$().label}</button>
          )}
        </For>
      </div>
      <ul data-slot="blog-grid-list">
        <For each={state().cards} keyed={(p: any) => p.id}>
          {(p$: () => any) => (
            <li data-slot="blog-grid-card" style={{ '--i': p$().index, '--hue': p$().hue }}>
              <div data-slot="blog-grid-cover" aria-hidden="true">
                <Show when={p$().image}>
                  <img data-slot="blog-grid-image" alt="" draggable="false" decoding="async" src={p$().image} />
                </Show>
                <span>{p$().category}</span>
              </div>
              <div data-slot="blog-grid-body">
                <p data-slot="blog-grid-meta">{p$().when}{' · '}{p$().read}</p>
                <h3>
                  <button type="button" data-slot="blog-grid-link" onClick={() => controller.open(p$().id)}>{p$().title}</button>
                </h3>
                <p data-slot="blog-grid-excerpt">{p$().excerpt}</p>
                <p data-slot="blog-grid-author">{'By '}{p$().author}</p>
              </div>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
