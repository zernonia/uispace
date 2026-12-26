'use client'
// Generated from registry/faq-search/faq-search.spec.mjs: edit the spec, then run `pnpm generate`.
// Questions with a search field: typing filters them and marks the words that matched; answers ease open and shut.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFaqSearch, type FaqEntry } from '@uispace/core/blocks/faq-search'

export interface FaqSearchProps {
  title: string
  subtitle?: string
  items: FaqEntry[]
  placeholder?: string

  /** Added to the root element's classes. */
  className?: string
}

export function FaqSearch(props: FaqSearchProps) {
  const [controller] = useState(() => createFaqSearch({ title: props.title, subtitle: props.subtitle, items: props.items, placeholder: props.placeholder }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'faq-search', controller: controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.','clear':'Clear the search.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="faq-search" data-block="" data-us="" ref={root} className={props.className}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      <div data-slot="faq-search-body">
        <div data-slot="faq-search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input type="search" data-slot="faq-search-input" aria-label="Search questions" autoComplete="off" placeholder={state.placeholder} />
          {state.query ? (
            <button type="button" data-slot="faq-search-clear" aria-label="Clear search" onClick={() => controller.clear()}>×</button>
          ) : null}
        </div>
        <p data-slot="faq-search-count" role="status">{state.count}</p>
        <div data-slot="faq-search-list">
          {state.rows.map((f) => (
            <div key={f.id} data-slot="faq-search-item" data-open={f.open ? '' : undefined} style={{ '--i': f.index } as CSSProperties}>
              <h3>
                <button type="button" data-slot="faq-search-question" aria-expanded={f.open ? 'true' : 'false'} onClick={() => controller.toggle(f.id)}>
                  <span>
                    {f.question.map((p) => (
                      <span key={p.id} data-hit={p.hit ? '' : undefined}>{p.text}</span>
                    ))}
                  </span>
                  <i aria-hidden="true"></i>
                </button>
              </h3>
              <div data-slot="faq-search-answer">
                <div>
                  <p>
                    {f.answer.map((p) => (
                      <span key={p.id} data-hit={p.hit ? '' : undefined}>{p.text}</span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {state.empty ? (
          <div data-slot="faq-search-empty">
            <p>No questions match “{state.query}”.</p>
            <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.clear()}>Clear search</button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
