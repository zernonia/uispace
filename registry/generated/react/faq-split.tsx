'use client'
// Generated from registry/faq-split/faq-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A heading on one side and questions on the other; one answer opens at a time, its height easing open.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createFaqSplit, type Faq } from '@uispace/core/blocks/faq-split'

export interface FaqSplitProps {
  title: string
  subtitle?: string
  items: Faq[]
  open?: string

  /** Added to the root element's classes. */
  className?: string
}

export function FaqSplit(props: FaqSplitProps) {
  const [controller] = useState(() => createFaqSplit({ title: props.title, subtitle: props.subtitle, items: props.items, open: props.open }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setOpen(props.open), [controller, props.open])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'faq-split', controller: controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="faq-split" data-block="" data-us="" ref={root} className={props.className}>
      <div data-slot="faq-split-layout">
        <header data-slot="faq-split-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
        <div data-slot="faq-split-list">
          {state.rows.map((f) => (
            <div key={f.id} data-slot="faq-split-item" data-open={f.open ? '' : undefined}>
              <h3>
                <button type="button" data-slot="faq-split-question" aria-expanded={f.open ? 'true' : 'false'} onClick={() => controller.toggle(f.id)}><span>{f.question}</span><i aria-hidden="true"></i></button>
              </h3>
              <div data-slot="faq-split-answer"><div><p>{f.answer}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
