'use client'
// Generated from registry/release-checklist/release-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
// A release checklist: tick the steps, and Release opens up once every one is done.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createReleaseChecklist, type Todo } from '@uispace/core/blocks/release-checklist'
import { ProgressRing } from './progress-ring'
import { RelativeTime } from './relative-time'
import { TodoCheck } from './todo-check'

export interface ReleaseChecklistProps {
  heading?: string
  subheading?: string
  version: string
  items: Todo[]
  last?: string
  onRelease?: (event: { version: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ReleaseChecklist(props: ReleaseChecklistProps) {
  const [controller] = useState(() => createReleaseChecklist({ heading: props.heading, subheading: props.subheading, version: props.version, items: props.items, last: props.last }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRelease: props.onRelease })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setVersion(props.version), [controller, props.version])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setLast(props.last), [controller, props.last])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'release-checklist', controller: controller, agent: {'actions':{'toggle':'Tick or untick a step: pass its id and true or false.','release':'Release. Every step must be ticked first.'},'confirm':{'release':'Release.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="release-checklist" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="release-checklist-card" data-released={state.released ? '' : undefined}>
        <header>
          <ProgressRing value={state.percent} />
          <div><b>{state.version}</b><small>{state.doneText}</small></div>
          <small data-slot="release-checklist-last">{state.lastLabel}{' '}<RelativeTime date={state.last} /></small>
        </header>
        <TodoCheck items={state.items} onToggle={($event) => controller.toggle($event.item.id, $event.done)} />
        <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Release." disabled={!state.ready} onClick={() => controller.release()}>{state.buttonLabel}</button>
      </div>
    </section>
  )
}
