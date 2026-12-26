'use client'
// Generated from registry/hero-answer/hero-answer.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for an assistant that shows its work: pick a question and the answer arrives sentence by sentence, each number opening the source and the line behind it.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createHeroAnswer, type AnswerQuestion } from '@uispace/core/blocks/hero-answer'

import { Radio, RadioGroup } from '@ui-sdk/react/radio'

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
  className?: string
}

export function HeroAnswer(props: HeroAnswerProps) {
  const [controller] = useState(() => createHeroAnswer({ heading: props.heading, subheading: props.subheading, primary: props.primary, secondary: props.secondary, note: props.note, questions: props.questions, questionsLabel: props.questionsLabel, sourcesLabel: props.sourcesLabel }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction, onSource: props.onSource })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPrimary(props.primary), [controller, props.primary])
  useEffect(() => controller.setSecondary(props.secondary), [controller, props.secondary])
  useEffect(() => controller.setNote(props.note), [controller, props.note])
  useEffect(() => controller.setQuestions(props.questions), [controller, props.questions])
  useEffect(() => controller.setQuestionsLabel(props.questionsLabel), [controller, props.questionsLabel])
  useEffect(() => controller.setSourcesLabel(props.sourcesLabel), [controller, props.sourcesLabel])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-answer', controller: controller, agent: {'actions':{'choose':'Ask one of the questions: pass its id.','cite':'Light up a source: pass its id.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-answer" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-answer-copy">
        <h1>{state.heading}</h1>
        {state.subheading ? (
          <p data-slot="hero-answer-subheading">{state.subheading}</p>
        ) : null}
        <div data-slot="hero-answer-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state.primary}</button>
          {state.secondary ? (
            <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onClick={() => controller.act('secondary')}>{state.secondary}</button>
          ) : null}
        </div>
        {state.note ? (
          <p data-slot="hero-answer-note">{state.note}</p>
        ) : null}
      </div>
      <div data-slot="hero-answer-panel">
        <RadioGroup data-variant="chips" data-part="hero-answer-questions" aria-label={state.questionsLabel} value={state.pick} onValueChange={($value: any) => controller.choose($value)}>
          {state.chips.map((c) => (
            <Radio key={c.id} value={c.id}>{c.label}</Radio>
          ))}
        </RadioGroup>
        <div data-slot="hero-answer-body">
          <div data-slot="hero-answer-text">
            <h2>{state.question}</h2>
            <p>
              {state.sentences.map((s) => (
                <span key={s.id} data-slot="hero-answer-sentence" data-shown={s.shown ? '' : undefined} data-on={s.on ? '' : undefined}>
                  {s.text}
                  {s.n ? (
                    <button type="button" data-slot="hero-answer-cite" data-source={s.source} aria-label={s.label} onClick={() => controller.cite(s.source)}>{s.n}</button>
                  ) : null}
                </span>
              ))}
            </p>
            <p data-slot="hero-answer-work" role="status" data-done={state.done ? '' : undefined}>{state.done ? state.work : ''}</p>
          </div>
          <div data-slot="hero-answer-sources">
            <h3>{state.sourcesLabel}</h3>
            <ol>
              {state.sources.map((x) => (
                <li key={x.id} data-shown={x.shown ? '' : undefined} data-on={x.on ? '' : undefined}>
                  <i aria-hidden="true">{x.n}</i>
                  <div><b>{x.title}</b><small>{x.from}</small><q>{x.quote}</q></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
