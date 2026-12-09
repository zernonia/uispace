<script lang="ts">
  // Generated from registry/member-list/member-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Team members with roles: press a role to cycle it and the badge flips to the new one; remove someone and undo it for a few seconds.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createMemberList, type Member } from '@uiverse/core/member-list'

  let { members, onrolechange, onremove }: {
    members: Member[]
    onrolechange?: (event: { id: string; role: string }) => void
    onremove?: (event: { id: string }) => void
  } = $props()

  const controller = createMemberList({
    members: untrack(() => members),
    onRoleChange: (event) => onrolechange?.(event),
    onRemove: (event) => onremove?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setMembers(members))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="member-list" bind:this={root}>
  <header data-slot="member-list-head"><h3>Members</h3><small>{state.count}</small></header>
  <ul>
    {#each state.members as m (m.id)}
      <li data-slot="member-list-member" data-removing={m.removing ? '' : undefined} style:--i={m.i}>
        <span data-slot="member-list-avatar" aria-hidden="true" style:--hue={m.hue}>{m.initials}</span>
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
          <button type="button" data-slot="member-list-role" data-role={m.role} aria-label={'Role for ' + m.name + ': ' + m.roleLabel + '. Change'} onclick={() => controller.cycle(m.id)}><span>{m.roleLabel}</span></button>
        {:else}
          <span data-slot="member-list-badge" data-role={m.role}>{m.role}</span>
        {/if}
        {#if m.editable}
          <button type="button" data-slot="member-list-remove" aria-label={'Remove ' + m.name} onclick={() => controller.remove(m.id)}>Remove</button>
        {:else}
          <span></span>
        {/if}
      </li>
    {/each}
  </ul>
  {#if state.undo}
    <div data-slot="member-list-undo" role="status">
      <span>{state.undoName} removed</span>
      <button type="button" onclick={() => controller.undo()}>Undo</button>
    </div>
  {/if}
</section>
