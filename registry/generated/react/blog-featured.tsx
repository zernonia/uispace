'use client'
// Generated from registry/blog-featured/blog-featured.spec.mjs: edit the spec, then run `pnpm generate`.
// A blog front page: one post featured large beside the next few; choosing a side post brings it to the front with a cross-fade.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createBlogFeatured, type FeaturedPost } from '@uispace/core/blocks/blog-featured'

export interface BlogFeaturedProps {
  heading: string
  subheading?: string
  posts: FeaturedPost[]
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function BlogFeatured(props: BlogFeaturedProps) {
  const [controller] = useState(() => createBlogFeatured({ heading: props.heading, subheading: props.subheading, posts: props.posts }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpen: props.onOpen })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPosts(props.posts), [controller, props.posts])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'blog-featured', controller: controller, agent: {'actions':{'feature':'Bring a side post to the front: pass its id.','open':'Open a post: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="blog-featured" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      <div data-slot="blog-featured-grid">
        {state.lead.map((p) => (
          <article key={p.id} data-slot="blog-featured-lead" style={{ '--hue': p.hue } as CSSProperties}>
            <div data-slot="blog-featured-cover" aria-hidden="true">
              {p.image ? (
                <img data-slot="blog-featured-image" alt="" draggable="false" decoding="async" src={p.image} />
              ) : null}
              <i></i>
              <i></i>
              <span>{p.category}</span>
            </div>
            <p data-slot="blog-featured-meta">{p.category}{' · '}{p.date}{' · '}{p.read}</p>
            <h3>
              <button type="button" data-slot="blog-featured-link" onClick={() => controller.open(p.id)}>{p.title}</button>
            </h3>
            <p>{p.excerpt}</p>
            <p data-slot="blog-featured-author">
              <span aria-hidden="true">
                {p.avatar ? (
                  <img data-slot="blog-featured-avatar" alt="" draggable="false" decoding="async" src={p.avatar} />
                ) : null}
                {p.initials}
              </span>
              {p.author}
            </p>
          </article>
        ))}
        <ul data-slot="blog-featured-side">
          {state.side.map((p) => (
            <li key={p.id} style={{ '--hue': p.hue, '--i': p.i } as CSSProperties}>
              <button type="button" data-slot="blog-featured-item" onClick={() => controller.feature(p.id)}>
                <span data-slot="blog-featured-thumb" aria-hidden="true">
                  {p.image ? (
                    <img data-slot="blog-featured-image" alt="" draggable="false" decoding="async" src={p.image} />
                  ) : null}
                </span>
                <span><small>{p.category}{' · '}{p.read}</small><b>{p.title}</b></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
