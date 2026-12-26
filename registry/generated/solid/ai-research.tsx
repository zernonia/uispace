// Generated from registry/ai-research/ai-research.spec.mjs: edit the spec, then run `pnpm generate`.
// Research with an assistant: ask, watch the reasoning stream, then read the answer and its sources.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function AiResearch(props: AiResearchProps) {
  const controller = createAiResearch({
    heading: props.heading,
    subheading: props.subheading,
    thought: props.thought,
    answer: props.answer,
    sources: props.sources,
    placeholder: props.placeholder,
    models: props.models,
    onAsk: (event) => props.onAsk?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.thought, (value) => controller.setThought(value))
  createEffect(() => props.answer, (value) => controller.setAnswer(value))
  createEffect(() => props.sources, (value) => controller.setSources(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  createEffect(() => props.models, (value) => controller.setModels(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ai-research', controller: controller, agent: {'actions':{'ask':'Ask a research question: pass the text. The reasoning streams, then the answer and its sources.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="ai-research" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="ai-research-body">
        <PromptInput placeholder={state().placeholder} loading={state().streaming} models={state().models} onSend={($event) => controller.ask($event.text)} />
        <Show when={state().asked}>
          <div data-slot="ai-research-run">
            <p data-slot="ai-research-question">{state().question}</p>
            <Reasoning text={state().thought} streaming={state().streaming} />
            <Show when={state().done}>
              <div data-slot="ai-research-answer" aria-live="polite"><p>{state().answer}</p><Sources items={state().sources} /></div>
            </Show>
          </div>
        </Show>
      </div>
    </section>
  )
}
