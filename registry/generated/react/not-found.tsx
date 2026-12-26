'use client'
// Generated from registry/not-found/not-found.spec.mjs: edit the spec, then run `pnpm generate`.
// A 404 page with big digits that lean toward the pointer, a search field and a few places to go instead.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createNotFound, type PageLink } from '@uispace/core/blocks/not-found'

export interface NotFoundProps {
  code?: string
  title: string
  subtitle?: string
  links?: PageLink[]
  placeholder?: string
  onFind?: (event: { query: string }) => void
  onNavigate?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function NotFound(props: NotFoundProps) {
  const [controller] = useState(() => createNotFound({ code: props.code, title: props.title, subtitle: props.subtitle, links: props.links, placeholder: props.placeholder }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onFind: props.onFind, onNavigate: props.onNavigate })
  })
  useEffect(() => controller.setCode(props.code), [controller, props.code])
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setLinks(props.links), [controller, props.links])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'not-found', controller: controller, agent: {'actions':{'navigate':'Go to one of the suggested places: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="not-found" data-block="" data-us="" ref={root} className={props.className}>
      <div data-slot="not-found-layout">
        <p data-slot="not-found-code">
          <span data-slot="sr-only">{'Error ' + state.code}</span>
          {state.digits.map((d) => (
            <span key={d.id} data-slot="not-found-digit" aria-hidden="true" style={{ '--i': d.index } as CSSProperties}>{d.d}</span>
          ))}
        </p>
        <h1>{state.title}</h1>
        <p data-slot="not-found-subtitle">{state.subtitle}</p>
        <form data-slot="not-found-search" role="search">
          <input type="search" name="q" aria-label="Search the site" placeholder={state.placeholder} />
          <button type="submit" data-slot="button" data-variant="solid">Search</button>
        </form>
        {state.links.length ? (
          <ul data-slot="not-found-links">
            {state.links.map((l) => (
              <li key={l.id}>
                <button type="button" data-slot="not-found-link" onClick={() => controller.navigate(l.id)}><strong>{l.label}</strong><span>{l.text}</span></button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
