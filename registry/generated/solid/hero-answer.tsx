// Generated from registry/hero-answer/hero-answer.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for an assistant that shows its work: pick a question and the answer arrives sentence by sentence, each number opening the source and the line behind it.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroAnswer, type AnswerQuestion } from '@uispace/core/blocks/hero-answer'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface HeroAnswerProps {
  heading: string
  subheading?: string
  primary?: string
  secondary?: string
  note?: string
  questions: AnswerQuestion[]
  questionsLabel?: string
  sourcesLabel?: string
  onAction?: (event: { action: 'primary' | 'secondary' }) => void
  onSource?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroAnswer(props: HeroAnswerProps) {
  const controller = createHeroAnswer({
    heading: props.heading,
    subheading: props.subheading,
    primary: props.primary,
    secondary: props.secondary,
    note: props.note,
    questions: props.questions,
    questionsLabel: props.questionsLabel,
    sourcesLabel: props.sourcesLabel,
    onAction: (event) => props.onAction?.(event),
    onSource: (event) => props.onSource?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  createEffect(() => props.secondary, (value) => controller.setSecondary(value))
  createEffect(() => props.note, (value) => controller.setNote(value))
  createEffect(() => props.questions, (value) => controller.setQuestions(value))
  createEffect(() => props.questionsLabel, (value) => controller.setQuestionsLabel(value))
  createEffect(() => props.sourcesLabel, (value) => controller.setSourcesLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-answer', controller: controller, agent: {'actions':{'choose':'Ask one of the questions: pass its id.','cite':'Light up a source: pass its id.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-answer" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-answer-copy">
        <h1>{state().heading}</h1>
        <Show when={state().subheading}>
          <p data-slot="hero-answer-subheading">{state().subheading}</p>
        </Show>
        <div data-slot="hero-answer-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state().primary}</button>
          <Show when={state().secondary}>
            <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onClick={() => controller.act('secondary')}>{state().secondary}</button>
          </Show>
        </div>
        <Show when={state().note}>
          <p data-slot="hero-answer-note">{state().note}</p>
        </Show>
      </div>
      <div data-slot="hero-answer-panel">
        <RadioGroup data-variant="chips" data-part="hero-answer-questions" aria-label={state().questionsLabel} value={state().pick} onValueChange={($value: any) => controller.choose($value)}>
          <For each={state().chips} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <Radio value={c$().id}>{c$().label}</Radio>
            )}
          </For>
        </RadioGroup>
        <div data-slot="hero-answer-body">
          <div data-slot="hero-answer-text">
            <h2>{state().question}</h2>
            <p>
              <For each={state().sentences} keyed={(s: any) => s.id}>
                {(s$: () => any) => (
                  <span data-slot="hero-answer-sentence" data-shown={s$().shown ? '' : undefined} data-on={s$().on ? '' : undefined}>
                    {s$().text}
                    <Show when={s$().n}>
                      <button type="button" data-slot="hero-answer-cite" data-source={s$().source} aria-label={s$().label} onClick={() => controller.cite(s$().source)}>{s$().n}</button>
                    </Show>
                  </span>
                )}
              </For>
            </p>
            <p data-slot="hero-answer-work" role="status" data-done={state().done ? '' : undefined}>{state().done ? state().work : ''}</p>
          </div>
          <div data-slot="hero-answer-sources">
            <h3>{state().sourcesLabel}</h3>
            <ol>
              <For each={state().sources} keyed={(x: any) => x.id}>
                {(x$: () => any) => (
                  <li data-shown={x$().shown ? '' : undefined} data-on={x$().on ? '' : undefined}>
                    <i aria-hidden="true">{x$().n}</i>
                    <div>
                      <b>{x$().title}</b>
                      <small>{x$().from}</small>
                      <q>{x$().quote}</q>
                    </div>
                  </li>
                )}
              </For>
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
