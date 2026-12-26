'use client'
// Generated from registry/feedback-form/feedback-form.spec.mjs: edit the spec, then run `pnpm generate`.
// A feedback form: five faces for how it felt, topics, a note and Send; it thanks you once sent.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createFeedbackForm, type ToggleOption } from '@uispace/core/blocks/feedback-form'
import { ToggleGroup } from './toggle-group'
import { Radio, RadioGroup } from '@ui-sdk/react/radio'

export interface FeedbackFormProps {
  heading?: string
  subheading?: string
  topics: ToggleOption[]
  onSend?: (event: { mood: number; topics: string[]; note: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function FeedbackForm(props: FeedbackFormProps) {
  const [controller] = useState(() => createFeedbackForm({ heading: props.heading, subheading: props.subheading, topics: props.topics }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSend: props.onSend })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setTopics(props.topics), [controller, props.topics])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'feedback-form', controller: controller, agent: {'actions':{'mood':'Choose how it felt by the face’s index, 0 (worst) to 4 (best).','topics':'Set the chosen topics: pass a list of their values.','send':'Send the feedback: pass the note text.','again':'Clear the form to send more feedback.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="feedback-form" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="feedback-form-card">
        {state.sent ? (
          <div data-slot="feedback-form-thanks" role="status">
            <b>Thank you!</b>
            <p>We read every note.</p>
            <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.again()}>Send another</button>
          </div>
        ) : (
          <form>
            <p data-slot="feedback-form-label">{'How was it? '}<small>{state.moodText}</small></p>
            <RadioGroup data-part="feedback-form-moods" data-variant="tiles" aria-label="How was it?" value={state.moodPick} onValueChange={($value: any) => controller.mood($value)}>
              {state.moods.map((m) => (
                <Radio key={m.id} aria-label={m.label} value={m.id}>{m.e}</Radio>
              ))}
            </RadioGroup>
            <p data-slot="feedback-form-label">What about?</p>
            <ToggleGroup items={state.topics} value={state.picked} multiple={true} onValueChange={($event) => controller.topics($event.value)} />
            <textarea data-slot="textarea" name="note" placeholder="Anything else? (optional)" aria-label="Note"></textarea>
            <button type="submit" data-slot="button" data-variant="solid" disabled={!state.canSend}>Send feedback</button>
          </form>
        )}
      </div>
    </section>
  )
}
