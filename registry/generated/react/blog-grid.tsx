'use client'
// Generated from registry/blog-grid/blog-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// Blog posts in a grid with category chips: choosing one lets the other posts go and the rest settle in.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createBlogGrid, type Post } from '@uispace/core/blocks/blog-grid'

export interface BlogGridProps {
  title: string
  subtitle?: string
  posts: Post[]
  all?: string
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function BlogGrid(props: BlogGridProps) {
  const [controller] = useState(() => createBlogGrid({ title: props.title, subtitle: props.subtitle, posts: props.posts, all: props.all }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpen: props.onOpen })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setPosts(props.posts), [controller, props.posts])
  useEffect(() => controller.setAll(props.all), [controller, props.all])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'blog-grid', controller: controller, agent: {'actions':{'filter':'Show one category: pass its name as on the chip.','open':'Open a post: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="blog-grid" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      <div data-slot="blog-grid-chips" role="group" aria-label="Categories">
        {state.chips.map((c) => (
          <button key={c.id} type="button" data-slot="blog-grid-chip" aria-pressed={c.on ? 'true' : 'false'} onClick={() => controller.filter(c.id)}>{c.label}</button>
        ))}
      </div>
      <ul data-slot="blog-grid-list">
        {state.cards.map((p) => (
          <li key={p.id} data-slot="blog-grid-card" style={{ '--i': p.index, '--hue': p.hue } as CSSProperties}>
            <div data-slot="blog-grid-cover" aria-hidden="true">
              {p.image ? (
                <img data-slot="blog-grid-image" alt="" draggable="false" decoding="async" src={p.image} />
              ) : null}
              <span>{p.category}</span>
            </div>
            <div data-slot="blog-grid-body">
              <p data-slot="blog-grid-meta">{p.when}{' · '}{p.read}</p>
              <h3>
                <button type="button" data-slot="blog-grid-link" onClick={() => controller.open(p.id)}>{p.title}</button>
              </h3>
              <p data-slot="blog-grid-excerpt">{p.excerpt}</p>
              <p data-slot="blog-grid-author">{'By '}{p.author}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
