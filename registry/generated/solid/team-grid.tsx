// Generated from registry/team-grid/team-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// The people behind the product, as cards that turn over on hover or focus to show a line about each person.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createTeamGrid, type Member } from '@uispace/core/blocks/team-grid'

export interface TeamGridProps {
  title: string
  subtitle?: string
  members: Member[]

  /** Added to the root element's classes. */
  class?: string
}

export function TeamGrid(props: TeamGridProps) {
  const controller = createTeamGrid({
    title: props.title,
    subtitle: props.subtitle,
    members: props.members,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.members, (value) => controller.setMembers(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'team-grid', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="team-grid" data-block="" data-us="" ref={root} class={props.class}>
      <header data-slot="block-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
      <ul data-slot="team-grid-list">
        <For each={state().members} keyed={(m: any) => m.id}>
          {(m$: () => any) => (
            <li data-slot="team-grid-card" style={{ '--member-color': m$().color }}>
              <button type="button" data-slot="team-grid-inner">
                <div data-slot="team-grid-front">
                  <span data-slot="team-grid-avatar" aria-hidden="true">
                    <Show when={m$().avatar}>
                      <img data-slot="team-grid-image" alt="" draggable="false" decoding="async" src={m$().avatar} />
                    </Show>
                    {m$().initials}
                  </span>
                  <b>{m$().name}</b>
                  <small>{m$().role}</small>
                </div>
                <div data-slot="team-grid-back"><p>{m$().bio}</p></div>
              </button>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
