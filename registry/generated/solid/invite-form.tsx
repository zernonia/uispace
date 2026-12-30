// Generated from registry/invite-form/invite-form.spec.mjs: edit the spec, then run `pnpm generate`.
// Invite teammates: addresses become chips as you type (bad ones turn red and shake), pick a role, send, and the invites slide into the pending list.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createInviteForm } from '@uispace/core/invite-form'

export interface InviteFormProps {
  roles?: ('admin' | 'member' | 'viewer')[]
  domain?: string
  onInvite?: (event: { emails: string[]; role: 'admin' | 'member' | 'viewer' }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function InviteForm(props: InviteFormProps) {
  const controller = createInviteForm({
    roles: props.roles,
    domain: props.domain,
    onInvite: (event) => props.onInvite?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.roles, (value) => controller.setRoles(value))
  createEffect(() => props.domain, (value) => controller.setDomain(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'invite-form', controller: controller, agent: {'actions':{'add':'Add an email address (or several, separated by commas) to the invitations.','remove':'Take an email address off the list.','setRoleTo':'The role the invited people get, by its name.','send':'Send the invitations.'},'confirm':{'send':'Send the invitations.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="invite-form" data-us="" ref={root} class={props.class}>
      <h3>Invite your team</h3>
      <div data-slot="invite-form-box" data-bad={state().bad ? '' : undefined}>
        <For each={state().chips} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <span data-slot="invite-form-chip" data-bad={c$().bad ? '' : undefined}>
              {c$().email}
              <button type="button" aria-label={'Remove ' + c$().email} onClick={() => controller.remove(c$().email)}>×</button>
            </span>
          )}
        </For>
        <input type="email" data-slot="invite-form-input" aria-label="Email addresses" multiple="" placeholder={state().placeholder} />
      </div>
      <div data-slot="invite-form-row">
        <div data-slot="invite-form-roles" role="group" aria-label="Role">
          <For each={state().roles} keyed={(r: any) => r.id}>
            {(r$: () => any) => (
              <button type="button" aria-pressed={r$().on ? 'true' : 'false'} onClick={() => controller.setRoleTo(r$().id)}>{r$().label}</button>
            )}
          </For>
        </div>
        <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Send the invitations." disabled={!state().canSend} onClick={() => controller.send()}>{state().sendLabel}</button>
      </div>
      <Show when={state().anySent}>
        <ul data-slot="invite-form-sent">
          <For each={state().sent} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <li style={{ '--i': s$().i }}>
                <span>{s$().email}</span>
                <small>{s$().role}{' · pending'}</small>
              </li>
            )}
          </For>
        </ul>
      </Show>
    </section>
  )
}
