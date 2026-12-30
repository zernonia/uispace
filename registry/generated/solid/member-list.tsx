// Generated from registry/member-list/member-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Team members with roles: press a role to cycle it and the badge flips to the new one; remove someone and undo it for a few seconds.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createMemberList, type Member } from '@uispace/core/member-list'

export interface MemberListProps {
  members: Member[]
  onRoleChange?: (event: { id: string; role: string }) => void
  onRemove?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function MemberList(props: MemberListProps) {
  const controller = createMemberList({
    members: props.members,
    onRoleChange: (event) => props.onRoleChange?.(event),
    onRemove: (event) => props.onRemove?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.members, (value) => controller.setMembers(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'member-list', controller: controller, agent: {'actions':{'setRole':'Give a member (by id) a role, by its name.','remove':'Remove a member by id. It can be undone for a few seconds.','undo':'Bring back the member just removed.'},'confirm':{'setRole':'Change this person’s role.','remove':'Remove this person from the team.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="member-list" data-us="" ref={root} class={props.class}>
      <header data-slot="member-list-head"><h3>Members</h3><small>{state().count}</small></header>
      <ul>
        <For each={state().members} keyed={(m: any) => m.id}>
          {(m$: () => any) => (
            <li data-slot="member-list-member" data-removing={m$().removing ? '' : undefined} style={{ '--i': m$().i }}>
              <span data-slot="member-list-avatar" aria-hidden="true" style={{ '--hue': m$().hue }}>
                <Show when={m$().avatar}>
                  <img data-slot="member-list-photo" alt="" draggable="false" decoding="async" src={m$().avatar} />
                </Show>
                {m$().initials}
              </span>
              <span data-slot="member-list-who">
                <b>
                  {m$().name}
                  <Show when={m$().you}>
                    <small>{' (you)'}</small>
                  </Show>
                </b>
                <small>{m$().email}</small>
              </span>
              <Show when={m$().editable} fallback={<span data-slot="member-list-badge" data-role={m$().role}>{m$().role}</span>}>
                <button type="button" data-slot="member-list-role" data-agent-confirm="Change this person’s role." data-role={m$().role} aria-label={'Role for ' + m$().name + ': ' + m$().roleLabel + '. Change'} onClick={() => controller.cycle(m$().id)}><span>{m$().roleLabel}</span></button>
              </Show>
              <Show when={m$().editable} fallback={<span></span>}>
                <button type="button" data-slot="member-list-remove" data-agent-confirm="Remove this person from the team." aria-label={'Remove ' + m$().name} onClick={() => controller.remove(m$().id)}>Remove</button>
              </Show>
            </li>
          )}
        </For>
      </ul>
      <Show when={state().undo}>
        <div data-slot="member-list-undo" role="status">
          <span>{state().undoName}{' removed'}</span>
          <button type="button" onClick={() => controller.undo()}>Undo</button>
        </div>
      </Show>
    </section>
  )
}
