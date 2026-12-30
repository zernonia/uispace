<script lang="ts">
  // Generated from registry/member-list/member-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Team members with roles: press a role to cycle it and the badge flips to the new one; remove someone and undo it for a few seconds.
  import { onMount, untrack } from 'svelte'
  import { createMemberList, type Member } from '@uispace/core/member-list'

  let { members, onrolechange, onremove, class: className }: {
    members: Member[]
    onrolechange?: (event: { id: string; role: string }) => void
    onremove?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createMemberList({
    members: untrack(() => members),
    onRoleChange: (event) => onrolechange?.(event),
    onRemove: (event) => onremove?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setMembers(members))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'member-list', controller: controller, agent: {'actions':{'setRole':'Give a member (by id) a role, by its name.','remove':'Remove a member by id. It can be undone for a few seconds.','undo':'Bring back the member just removed.'},'confirm':{'setRole':'Change this person’s role.','remove':'Remove this person from the team.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="member-list" data-us="" bind:this={root} class={className}>
  <header data-slot="member-list-head"><h3>Members</h3><small>{view.count}</small></header>
  <ul>
    {#each view.members as m (m.id)}
      <li data-slot="member-list-member" data-removing={m.removing ? '' : undefined} style:--i={m.i}>
        <span data-slot="member-list-avatar" aria-hidden="true" style:--hue={m.hue}>
          {#if m.avatar}
            <img data-slot="member-list-photo" alt="" draggable="false" decoding="async" src={m.avatar} />
          {/if}
          {m.initials}
        </span>
        <span data-slot="member-list-who">
          <b>
            {m.name}
            {#if m.you}
              <small> (you)</small>
            {/if}
          </b>
          <small>{m.email}</small>
        </span>
        {#if m.editable}
          <button type="button" data-slot="member-list-role" data-agent-confirm="Change this person’s role." data-role={m.role} aria-label={'Role for ' + m.name + ': ' + m.roleLabel + '. Change'} onclick={() => controller.cycle(m.id)}><span>{m.roleLabel}</span></button>
        {:else}
          <span data-slot="member-list-badge" data-role={m.role}>{m.role}</span>
        {/if}
        {#if m.editable}
          <button type="button" data-slot="member-list-remove" data-agent-confirm="Remove this person from the team." aria-label={'Remove ' + m.name} onclick={() => controller.remove(m.id)}>Remove</button>
        {:else}
          <span></span>
        {/if}
      </li>
    {/each}
  </ul>
  {#if view.undo}
    <div data-slot="member-list-undo" role="status">
      <span>{view.undoName} removed</span>
      <button type="button" onclick={() => controller.undo()}>Undo</button>
    </div>
  {/if}
</section>
