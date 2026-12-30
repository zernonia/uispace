// Generated from registry/release-checklist/release-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
// A release checklist: tick the steps, and Release opens up once every one is done.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function ReleaseChecklist(props: ReleaseChecklistProps) {
  const controller = createReleaseChecklist({
    heading: props.heading,
    subheading: props.subheading,
    version: props.version,
    items: props.items,
    last: props.last,
    onRelease: (event) => props.onRelease?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.version, (value) => controller.setVersion(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.last, (value) => controller.setLast(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'release-checklist', controller: controller, agent: {'actions':{'toggle':'Tick or untick a step: pass its id and true or false.','release':'Release. Every step must be ticked first.'},'confirm':{'release':'Release.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="release-checklist" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="release-checklist-card" data-released={state().released ? '' : undefined}>
        <header>
          <ProgressRing value={state().percent} />
          <div><b>{state().version}</b><small>{state().doneText}</small></div>
          <small data-slot="release-checklist-last">
            {state().lastLabel}
            {' '}
            <RelativeTime date={state().last} />
          </small>
        </header>
        <TodoCheck items={state().items} onToggle={($event) => controller.toggle($event.item.id, $event.done)} />
        <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Release." disabled={!state().ready} onClick={() => controller.release()}>{state().buttonLabel}</button>
      </div>
    </section>
  )
}
