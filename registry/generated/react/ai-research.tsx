'use client'
// Generated from registry/ai-research/ai-research.spec.mjs: edit the spec, then run `pnpm generate`.
// Research with an assistant: ask, watch the reasoning stream, then read the answer and its sources.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createAiResearch, type Source, type PromptModel } from '@uispace/core/blocks/ai-research'
import { PromptInput } from './prompt-input'
import { Reasoning } from './reasoning'
import { Sources } from './sources'

export interface AiResearchProps {
  heading?: string
  subheading?: string
  thought: string
  answer: string
  sources: Source[]
  placeholder?: string
  models?: PromptModel[]
  onAsk?: (event: { text: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function AiResearch(props: AiResearchProps) {
  const [controller] = useState(() => createAiResearch({ heading: props.heading, subheading: props.subheading, thought: props.thought, answer: props.answer, sources: props.sources, placeholder: props.placeholder, models: props.models }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAsk: props.onAsk })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setThought(props.thought), [controller, props.thought])
  useEffect(() => controller.setAnswer(props.answer), [controller, props.answer])
  useEffect(() => controller.setSources(props.sources), [controller, props.sources])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => controller.setModels(props.models), [controller, props.models])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'ai-research', controller: controller, agent: {'actions':{'ask':'Ask a research question: pass the text. The reasoning streams, then the answer and its sources.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="ai-research" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="ai-research-body">
        <PromptInput placeholder={state.placeholder} loading={state.streaming} models={state.models} onSend={($event) => controller.ask($event.text)} />
        {state.asked ? (
          <div data-slot="ai-research-run">
            <p data-slot="ai-research-question">{state.question}</p>
            <Reasoning text={state.thought} streaming={state.streaming} />
            {state.done ? (
              <div data-slot="ai-research-answer" aria-live="polite"><p>{state.answer}</p><Sources items={state.sources} /></div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}
