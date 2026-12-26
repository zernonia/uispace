// Generated from registry/careers-list/careers-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Open roles with team chips and a search that filter as you type, a count that follows, and rows whose arrow slides on hover.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCareersList, type Job } from '@uispace/core/blocks/careers-list'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface CareersListProps {
  heading: string
  subheading?: string
  jobs: Job[]
  onApply?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CareersList(props: CareersListProps) {
  const controller = createCareersList({
    heading: props.heading,
    subheading: props.subheading,
    jobs: props.jobs,
    onApply: (event) => props.onApply?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.jobs, (value) => controller.setJobs(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'careers-list', controller: controller, agent: {'actions':{'team':'Show one team’s roles: pass the team id from state.','apply':'Start an application for a role: pass the role id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="careers-list" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      <div data-slot="careers-list-tools">
        <RadioGroup data-part="careers-list-teams" data-variant="chips" aria-label="Team" value={state().teamPick} onValueChange={($value: any) => controller.team($value)}>
          <For each={state().teams} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <Radio value={t$().id}>{t$().label}<small>{t$().n}</small></Radio>
            )}
          </For>
        </RadioGroup>
        <label data-slot="careers-list-search">
          <span aria-hidden="true"></span>
          <input type="search" placeholder="Search roles" aria-label="Search roles" />
        </label>
      </div>
      <p data-slot="careers-list-count" aria-live="polite">{state().count}</p>
      <ul data-slot="careers-list-jobs">
        <For each={state().jobs} keyed={(j: any) => j.id}>
          {(j$: () => any) => (
            <li style={{ '--i': j$().i }}>
              <button type="button" data-slot="careers-list-job" onClick={() => controller.apply(j$().id)}>
                <span data-slot="careers-list-title">
                  <b>{j$().title}</b>
                  <Show when={j$().isNew}>
                    <em>New</em>
                  </Show>
                </span>
                <span data-slot="careers-list-team">{j$().team}</span>
                <span data-slot="careers-list-where">{j$().location}{' · '}{j$().type}</span>
                <i aria-hidden="true"></i>
              </button>
            </li>
          )}
        </For>
      </ul>
      <Show when={state().empty}>
        <p data-slot="careers-list-empty">No roles match. Try another team or search.</p>
      </Show>
    </section>
  )
}
