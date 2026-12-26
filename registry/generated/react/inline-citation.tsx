'use client'
// Generated from registry/inline-citation/inline-citation.spec.mjs: edit the spec, then run `pnpm generate`.
// Numbered sources inside the sentence. Point at one and a card shows the page and the exact line it came from; move to the next and the card follows.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createInlineCitation, type Citation } from '@uispace/core/inline-citation'

export interface InlineCitationProps {
  text: string
  sources: Citation[]
  label?: string
  onOpen?: (event: { index: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function InlineCitation(props: InlineCitationProps) {
  const [controller] = useState(() => createInlineCitation({ text: props.text, sources: props.sources, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpen: props.onOpen })
  })
  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => controller.setSources(props.sources), [controller, props.sources])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'inline-citation', controller: controller, agent: {'actions':[]} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="inline-citation" role="group" data-us="" ref={root} aria-label={state.label} className={props.className}>
      <p data-slot="inline-citation-text">
        {state.parts.map((x) => (
          <span key={x.id}>
            {x.cite ? (
              <a data-slot="inline-citation-mark" target="_blank" rel="noopener" href={x.href} data-id={x.id} data-n={x.n} data-on={state.at === x.id ? '' : undefined} aria-label={x.label} aria-describedby={state.at === x.id ? 'inline-citation-source' : undefined}>{x.text}</a>
            ) : (
              <>
                {x.text}
              </>
            )}
          </span>
        ))}
      </p>
      {state.open ? (
        <div data-slot="inline-citation-card" id="inline-citation-source" popover="manual" data-up={state.up ? '' : undefined} style={{ '--x': state.x, '--y': state.y } as CSSProperties}>
          <span data-slot="inline-citation-site">
            <i aria-hidden="true">{state.source.n}</i>
            {state.source.site}
            {state.source.date ? (
              <time>{state.source.date}</time>
            ) : null}
          </span>
          <a data-slot="inline-citation-title" target="_blank" rel="noopener" tabIndex={-1} href={state.source.url}>{state.source.title}</a>
          {state.source.quote ? (
            <blockquote>{state.source.quote}</blockquote>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
