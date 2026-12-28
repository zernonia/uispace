'use client'
// Generated from registry/flipbook/flipbook.spec.mjs: edit the spec, then run `pnpm generate`.
// A magazine whose pages fold and curl under your finger. Pull a corner, press a page or use the arrow keys; two pages side by side, or one on a phone.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createFlipbook, type FlipPage } from '@uispace/core/flipbook'

export interface FlipbookProps {
  pages: FlipPage[]
  page?: number
  ratio?: number
  label?: string
  onPageChange?: (event: { page: number; pages: number[] }) => void
  renderSheet?: (leaf: FlipPage) => ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Flipbook(props: FlipbookProps) {
  const [controller] = useState(() => createFlipbook({ pages: props.pages, page: props.page, ratio: props.ratio, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPageChange: props.onPageChange })
  })
  useEffect(() => controller.setPages(props.pages), [controller, props.pages])
  useEffect(() => controller.setPage(props.page), [controller, props.page])
  useEffect(() => controller.setRatio(props.ratio), [controller, props.ratio])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'flipbook', controller: controller, agent: {'actions':{'next':'Turn to the next page.','previous':'Turn back a page.','open':'Open at a page: pass its number, from 0.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="flipbook" data-us="" ref={root} aria-label={state.label} className={props.className}>
      <div data-slot="flipbook-stage">
        {state.pages.map((p) => (
          <article key={p.id} data-slot="flipbook-page" data-index={state.pages.indexOf(p)} data-tinted={p.color ? '' : undefined} data-full={p.image && !p.text ? '' : undefined} style={{ '--tint': p.color ?? '' } as CSSProperties}>
            {props.renderSheet ? props.renderSheet(p) : (
              <>
                {p.image ? (
                  <img draggable="false" decoding="async" src={p.image ?? ''} alt={p.alt ?? ''} />
                ) : null}
                {p.eyebrow || p.title || p.text ? (
                  <div data-slot="flipbook-words">
                    {p.eyebrow ? (
                      <small>{p.eyebrow ?? ''}</small>
                    ) : null}
                    {p.title ? (
                      <h3>{p.title ?? ''}</h3>
                    ) : null}
                    {p.text ? (
                      <p>{p.text ?? ''}</p>
                    ) : null}
                  </div>
                ) : null}
              </>
            )}
          </article>
        ))}
        <div data-slot="flipbook-paper" aria-hidden="true"></div>
        <div data-slot="flipbook-cast" aria-hidden="true"><i></i></div>
        <div data-slot="flipbook-gloss" aria-hidden="true"><i></i></div>
      </div>
      <footer data-slot="flipbook-foot">
        <button type="button" data-slot="flipbook-step" aria-label="Previous page" disabled={state.first} onClick={() => controller.previous()}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m9.500 4-4 4 4 4"></path></svg>
        </button>
        <span aria-hidden="true">{state.place}</span>
        <span data-slot="sr-only" role="status">{state.said}</span>
        <button type="button" data-slot="flipbook-step" aria-label="Next page" disabled={state.final} onClick={() => controller.next()}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6.500 4 4 4-4 4"></path></svg>
        </button>
      </footer>
    </section>
  )
}
