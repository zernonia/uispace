'use client'
// Generated from registry/invite-form/invite-form.spec.mjs: edit the spec, then run `pnpm generate`.
// Invite teammates: addresses become chips as you type (bad ones turn red and shake), pick a role, send, and the invites slide into the pending list.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createInviteForm } from '@uispace/core/invite-form'

export interface InviteFormProps {
  roles?: ('admin' | 'member' | 'viewer')[]
  domain?: string
  onInvite?: (event: { emails: string[]; role: 'admin' | 'member' | 'viewer' }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function InviteForm(props: InviteFormProps) {
  const [controller] = useState(() => createInviteForm({ roles: props.roles, domain: props.domain }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onInvite: props.onInvite })
  })
  useEffect(() => controller.setRoles(props.roles), [controller, props.roles])
  useEffect(() => controller.setDomain(props.domain), [controller, props.domain])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'invite-form', controller: controller, agent: {'actions':{'add':'Add an email address (or several, separated by commas) to the invitations.','remove':'Take an email address off the list.','setRoleTo':'The role the invited people get, by its name.','send':'Send the invitations.'},'confirm':{'send':'Send the invitations.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="invite-form" data-us="" ref={root} className={props.className}>
      <h3>Invite your team</h3>
      <div data-slot="invite-form-box" data-bad={state.bad ? '' : undefined}>
        {state.chips.map((c) => (
          <span key={c.id} data-slot="invite-form-chip" data-bad={c.bad ? '' : undefined}>
            {c.email}
            <button type="button" aria-label={'Remove ' + c.email} onClick={() => controller.remove(c.email)}>×</button>
          </span>
        ))}
        <input type="email" data-slot="invite-form-input" aria-label="Email addresses" multiple placeholder={state.placeholder} />
      </div>
      <div data-slot="invite-form-row">
        <div data-slot="invite-form-roles" role="group" aria-label="Role">
          {state.roles.map((r) => (
            <button key={r.id} type="button" aria-pressed={r.on ? 'true' : 'false'} onClick={() => controller.setRoleTo(r.id)}>{r.label}</button>
          ))}
        </div>
        <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Send the invitations." disabled={!state.canSend} onClick={() => controller.send()}>{state.sendLabel}</button>
      </div>
      {state.anySent ? (
        <ul data-slot="invite-form-sent">
          {state.sent.map((s) => (
            <li key={s.id} style={{ '--i': s.i } as CSSProperties}><span>{s.email}</span><small>{s.role}{' · pending'}</small></li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
