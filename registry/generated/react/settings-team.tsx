'use client'
// Generated from registry/settings-team/settings-team.spec.mjs: edit the spec, then run `pnpm generate`.
// Team settings: invite people (they join the list at once), change roles, remove people, and see the seats used.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function SettingsTeam(props: SettingsTeamProps) {
  const [controller] = useState(() => createSettingsTeam({ heading: props.heading, subheading: props.subheading, members: props.members, seats: props.seats, domain: props.domain }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onInvite: props.onInvite, onRemove: props.onRemove })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setMembers(props.members), [controller, props.members])
  useEffect(() => controller.setSeats(props.seats), [controller, props.seats])
  useEffect(() => controller.setDomain(props.domain), [controller, props.domain])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'settings-team', controller: controller, agent: {'actions':{'invite':'Invite people to the team: pass a list of email addresses and a role (\'admin\', \'member\' or \'viewer\').','remove':'Remove a person from the team: pass their id.','role':'Change a person’s role: pass their id and \'admin\', \'member\' or \'viewer\'.'},'confirm':{'invite':'Invite people to the team.','remove':'Remove a person from the team.','role':'Change a person’s role.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="settings-team" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="settings-team-seats">
        <AvatarStack items={state.avatars} max={5} />
        <div>
          <b>{state.seatsText}</b>
          <span data-slot="block-meter" aria-hidden="true" data-full={state.full ? '' : undefined} style={{ '--used': state.used } as CSSProperties}><i></i></span>
        </div>
      </div>
      <div data-slot="settings-team-grid">
        <InviteForm domain={state.domain} onInvite={($event) => controller.invite($event.emails, $event.role)} />
        <MemberList members={state.members} onRemove={($event) => controller.remove($event.id)} onRoleChange={($event) => controller.role($event.id, $event.role)} />
      </div>
    </section>
  )
}
