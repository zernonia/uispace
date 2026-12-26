// Generated from registry/settings-team/settings-team.spec.mjs: edit the spec, then run `pnpm generate`.
// Team settings: invite people (they join the list at once), change roles, remove people, and see the seats used.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createSettingsTeam, type Member } from '@uispace/core/blocks/settings-team'
import { AvatarStack } from './avatar-stack'
import { InviteForm } from './invite-form'
import { MemberList } from './member-list'

export interface SettingsTeamProps {
  heading?: string
  subheading?: string
  members: Member[]
  seats?: number
  domain?: string
  onInvite?: (event: { emails: string[]; role: 'admin' | 'member' | 'viewer' }) => void
  onRemove?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SettingsTeam(props: SettingsTeamProps) {
  const controller = createSettingsTeam({
    heading: props.heading,
    subheading: props.subheading,
    members: props.members,
    seats: props.seats,
    domain: props.domain,
    onInvite: (event) => props.onInvite?.(event),
    onRemove: (event) => props.onRemove?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.members, (value) => controller.setMembers(value))
  createEffect(() => props.seats, (value) => controller.setSeats(value))
  createEffect(() => props.domain, (value) => controller.setDomain(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-team', controller: controller, agent: {'actions':{'invite':'Invite people to the team: pass a list of email addresses and a role (\'admin\', \'member\' or \'viewer\').','remove':'Remove a person from the team: pass their id.','role':'Change a person’s role: pass their id and \'admin\', \'member\' or \'viewer\'.'},'confirm':{'invite':'Invite people to the team.','remove':'Remove a person from the team.','role':'Change a person’s role.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="settings-team" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="settings-team-seats">
        <AvatarStack items={state().avatars} max={5} />
        <div>
          <b>{state().seatsText}</b>
          <span data-slot="block-meter" aria-hidden="true" data-full={state().full ? '' : undefined} style={{ '--used': state().used }}><i></i></span>
        </div>
      </div>
      <div data-slot="settings-team-grid">
        <InviteForm domain={state().domain} onInvite={($event) => controller.invite($event.emails, $event.role)} />
        <MemberList members={state().members} onRemove={($event) => controller.remove($event.id)} onRoleChange={($event) => controller.role($event.id, $event.role)} />
      </div>
    </section>
  )
}
