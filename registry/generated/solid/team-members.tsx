// Generated from registry/team-members/team-members.spec.mjs: edit the spec, then run `pnpm generate`.
// The team as cards dealt in one after another; each flips over to say what the person does and where they are.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createTeamMembers, type Person } from '@uispace/core/blocks/team-members'

export interface TeamMembersProps {
  heading: string
  subheading?: string
  people: Person[]

  /** Added to the root element's classes. */
  class?: string
}

export function TeamMembers(props: TeamMembersProps) {
  const controller = createTeamMembers({
    heading: props.heading,
    subheading: props.subheading,
    people: props.people,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.people, (value) => controller.setPeople(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'team-members', controller: controller, agent: {'actions':{'flip':'Turn a person’s card over: pass their id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="team-members" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      <ul data-slot="team-members-grid">
        <For each={state().people} keyed={(x: any) => x.id}>
          {(x$: () => any) => (
            <li data-slot="team-members-card" data-flipped={x$().flipped ? '' : undefined} style={{ '--i': x$().i, '--hue': x$().hue }}>
              <button type="button" aria-pressed={x$().flipped ? 'true' : 'false'} onClick={() => controller.flip(x$().id)}>
                <span data-slot="team-members-front">
                  <span data-slot="team-members-photo" aria-hidden="true">
                    <i></i>
                    <b>{x$().initials}</b>
                    <Show when={x$().avatar}>
                      <img data-slot="team-members-image" alt="" draggable="false" decoding="async" src={x$().avatar} />
                    </Show>
                  </span>
                  <b>{x$().name}</b>
                  <small>{x$().role}</small>
                </span>
                <span data-slot="team-members-back">
                  <b>{x$().name}</b>
                  <span>{x$().bio}</span>
                  <Show when={x$().location}>
                    <small>{'📍 '}{x$().location}</small>
                  </Show>
                </span>
              </button>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
