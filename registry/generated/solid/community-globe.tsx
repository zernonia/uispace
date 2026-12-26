// Generated from registry/community-globe/community-globe.spec.mjs: edit the spec, then run `pnpm generate`.
// Where the members of a community are, on a turning globe, beside a list with each one’s local time; “Awake now” keeps only those in daytime, and choosing a member turns the globe to them.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCommunityGlobe, type GeoInput, type CommunityMember } from '@uispace/maps/blocks/community-globe'
import { GlobeMap } from './globe-map'

export interface CommunityGlobeProps {
  heading?: string
  subheading?: string
  geo: GeoInput
  members: CommunityMember[]
  awakeOnly?: boolean
  onSelect?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CommunityGlobe(props: CommunityGlobeProps) {
  const controller = createCommunityGlobe({
    heading: props.heading,
    subheading: props.subheading,
    geo: props.geo,
    members: props.members,
    awakeOnly: props.awakeOnly,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.geo, (value) => controller.setGeo(value))
  createEffect(() => props.members, (value) => controller.setMembers(value))
  createEffect(() => props.awakeOnly, (value) => controller.setAwakeOnly(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'community-globe', controller: controller, agent: {'actions':{'select':'Turn the globe to a member: pass their id.','toggleAwake':'Keep only members in daytime, or show everyone again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="community-globe" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="community-globe-grid">
        <div data-slot="community-globe-stage">
          <GlobeMap geo={state().geo} markers={state().markers} selected={state().selected} still={state().still} list={false} onSelect={($event) => controller.select($event.id)} />
        </div>
        <article data-slot="block-panel" data-panel="members">
          <header data-slot="block-panel-head">
            <h3>Members</h3>
            <button type="button" data-slot="community-globe-awake" aria-pressed={state().awakeOnly ? 'true' : 'false'} onClick={() => controller.toggleAwake()}>Awake now</button>
          </header>
          <ul data-slot="community-globe-list">
            <For each={state().members} keyed={(m: any) => m.id}>
              {(m$: () => any) => (
                <li>
                  <button type="button" aria-pressed={m$().on ? 'true' : 'false'} onClick={() => controller.select(m$().id)}>
                    <span data-slot="community-globe-avatar" aria-hidden="true">
                      <Show when={m$().photo}>
                        <img alt="" decoding="async" src={m$().photo} />
                      </Show>
                      {m$().initials}
                    </span>
                    <span aria-hidden="true">
                      <b>{m$().name}</b>
                      <small>{m$().city}{' · '}{m$().role}</small>
                    </span>
                    <span data-slot="community-globe-time" aria-hidden="true" data-awake={m$().awake ? '' : undefined}><b>{m$().time}</b><small>{m$().state}</small></span>
                    <span data-slot="sr-only">{m$().label}</span>
                  </button>
                </li>
              )}
            </For>
          </ul>
        </article>
      </div>
      <p data-slot="block-note" data-bar="">{state().count}{' · '}{state().awakeCount}</p>
    </section>
  )
}
