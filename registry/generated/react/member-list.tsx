'use client'
// Generated from registry/member-list/member-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Team members with roles: press a role to cycle it and the badge flips to the new one; remove someone and undo it for a few seconds.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createMemberList, type Member } from '@uispace/core/member-list'

export interface MemberListProps {
  members: Member[]
  onRoleChange?: (event: { id: string; role: string }) => void
  onRemove?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function MemberList(props: MemberListProps) {
  const [controller] = useState(() => createMemberList({ members: props.members }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRoleChange: props.onRoleChange, onRemove: props.onRemove })
  })
  useEffect(() => controller.setMembers(props.members), [controller, props.members])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'member-list', controller: controller, agent: {'actions':{'setRole':'Give a member (by id) a role, by its name.','remove':'Remove a member by id. It can be undone for a few seconds.','undo':'Bring back the member just removed.'},'confirm':{'setRole':'Change this person’s role.','remove':'Remove this person from the team.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="member-list" data-us="" ref={root} className={props.className}>
      <header data-slot="member-list-head"><h3>Members</h3><small>{state.count}</small></header>
      <ul>
        {state.members.map((m) => (
          <li key={m.id} data-slot="member-list-member" data-removing={m.removing ? '' : undefined} style={{ '--i': m.i } as CSSProperties}>
            <span data-slot="member-list-avatar" aria-hidden="true" style={{ '--hue': m.hue } as CSSProperties}>
              {m.avatar ? (
                <img data-slot="member-list-photo" alt="" draggable="false" decoding="async" src={m.avatar} />
              ) : null}
              {m.initials}
            </span>
            <span data-slot="member-list-who">
              <b>
                {m.name}
                {m.you ? (
                  <small>{' (you)'}</small>
                ) : null}
              </b>
              <small>{m.email}</small>
            </span>
            {m.editable ? (
              <button type="button" data-slot="member-list-role" data-agent-confirm="Change this person’s role." data-role={m.role} aria-label={'Role for ' + m.name + ': ' + m.roleLabel + '. Change'} onClick={() => controller.cycle(m.id)}><span>{m.roleLabel}</span></button>
            ) : (
              <span data-slot="member-list-badge" data-role={m.role}>{m.role}</span>
            )}
            {m.editable ? (
              <button type="button" data-slot="member-list-remove" data-agent-confirm="Remove this person from the team." aria-label={'Remove ' + m.name} onClick={() => controller.remove(m.id)}>Remove</button>
            ) : (
              <span></span>
            )}
          </li>
        ))}
      </ul>
      {state.undo ? (
        <div data-slot="member-list-undo" role="status">
          <span>{state.undoName}{' removed'}</span>
          <button type="button" onClick={() => controller.undo()}>Undo</button>
        </div>
      ) : null}
    </section>
  )
}
