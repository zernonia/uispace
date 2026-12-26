'use client'
// Generated from registry/case-study/case-study.spec.mjs: edit the spec, then run `pnpm generate`.
// A customer story: the quote and who said it beside the results, as figures that count up when the section scrolls in.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createCaseStudy, type CaseMetric } from '@uispace/core/blocks/case-study'

export interface CaseStudyProps {
  company: string
  quote: string
  author: string
  byline?: string
  metrics: CaseMetric[]
  hue?: number
  link?: string
  onRead?: (event: Record<string, never>) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CaseStudy(props: CaseStudyProps) {
  const [controller] = useState(() => createCaseStudy({ company: props.company, quote: props.quote, author: props.author, byline: props.byline, metrics: props.metrics, hue: props.hue, link: props.link }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRead: props.onRead })
  })
  useEffect(() => controller.setCompany(props.company), [controller, props.company])
  useEffect(() => controller.setQuote(props.quote), [controller, props.quote])
  useEffect(() => controller.setAuthor(props.author), [controller, props.author])
  useEffect(() => controller.setByline(props.byline), [controller, props.byline])
  useEffect(() => controller.setMetrics(props.metrics), [controller, props.metrics])
  useEffect(() => controller.setHue(props.hue), [controller, props.hue])
  useEffect(() => controller.setLink(props.link), [controller, props.link])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'case-study', controller: controller, agent: {'actions':{'read':'Open the full story.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="case-study" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className} style={{ '--hue': state.hue } as CSSProperties}>
      <div data-slot="case-study-card">
        <div data-slot="case-study-quote">
          <p data-slot="case-study-company"><i aria-hidden="true">{state.mark}</i>{state.company}</p>
          <blockquote><p>{state.quote}</p></blockquote>
          <div data-slot="case-study-author">
            <span aria-hidden="true">{state.initials}</span>
            <b>{state.author}</b>
            <small>{state.byline}</small>
          </div>
          <button type="button" data-slot="case-study-link" onClick={() => controller.read()}>{state.link}<i aria-hidden="true">→</i></button>
        </div>
        <dl data-slot="case-study-metrics">
          {state.metrics.map((m) => (
            <div key={m.id} data-slot="case-study-metric" style={{ '--i': m.i, '--n': m.n } as CSSProperties}>
              <dt>{m.label}</dt>
              <dd>
                <span aria-hidden="true">{m.prefix}<b></b>{m.suffix}</span>
                <span data-slot="sr-only">{m.spoken}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
