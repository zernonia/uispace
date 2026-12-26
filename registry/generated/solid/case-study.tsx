// Generated from registry/case-study/case-study.spec.mjs: edit the spec, then run `pnpm generate`.
// A customer story: the quote and who said it beside the results, as figures that count up when the section scrolls in.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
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
  class?: string
}

export function CaseStudy(props: CaseStudyProps) {
  const controller = createCaseStudy({
    company: props.company,
    quote: props.quote,
    author: props.author,
    byline: props.byline,
    metrics: props.metrics,
    hue: props.hue,
    link: props.link,
    onRead: (event) => props.onRead?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.company, (value) => controller.setCompany(value))
  createEffect(() => props.quote, (value) => controller.setQuote(value))
  createEffect(() => props.author, (value) => controller.setAuthor(value))
  createEffect(() => props.byline, (value) => controller.setByline(value))
  createEffect(() => props.metrics, (value) => controller.setMetrics(value))
  createEffect(() => props.hue, (value) => controller.setHue(value))
  createEffect(() => props.link, (value) => controller.setLink(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'case-study', controller: controller, agent: {'actions':{'read':'Open the full story.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="case-study" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class} style={{ '--hue': state().hue }}>
      <div data-slot="case-study-card">
        <div data-slot="case-study-quote">
          <p data-slot="case-study-company"><i aria-hidden="true">{state().mark}</i>{state().company}</p>
          <blockquote><p>{state().quote}</p></blockquote>
          <div data-slot="case-study-author">
            <span aria-hidden="true">{state().initials}</span>
            <b>{state().author}</b>
            <small>{state().byline}</small>
          </div>
          <button type="button" data-slot="case-study-link" onClick={() => controller.read()}>{state().link}<i aria-hidden="true">→</i></button>
        </div>
        <dl data-slot="case-study-metrics">
          <For each={state().metrics} keyed={(m: any) => m.id}>
            {(m$: () => any) => (
              <div data-slot="case-study-metric" style={{ '--i': m$().i, '--n': m$().n }}>
                <dt>{m$().label}</dt>
                <dd>
                  <span aria-hidden="true">{m$().prefix}<b></b>{m$().suffix}</span>
                  <span data-slot="sr-only">{m$().spoken}</span>
                </dd>
              </div>
            )}
          </For>
        </dl>
      </div>
    </section>
  )
}
