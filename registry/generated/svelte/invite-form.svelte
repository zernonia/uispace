<script lang="ts">
  // Generated from registry/invite-form/invite-form.spec.mjs: edit the spec, then run `pnpm generate`.
  // Invite teammates: addresses become chips as you type (bad ones turn red and shake), pick a role, send, and the invites slide into the pending list.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createInviteForm } from '@uiverse/core/invite-form'

  let { roles, domain, oninvite }: {
    roles?: ('admin' | 'member' | 'viewer')[]
    domain?: string
    oninvite?: (event: { emails: string[]; role: 'admin' | 'member' | 'viewer' }) => void
  } = $props()

  const controller = createInviteForm({
    roles: untrack(() => roles),
    domain: untrack(() => domain),
    onInvite: (event) => oninvite?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setRoles(roles))
  $effect(() => controller.setDomain(domain))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="invite-form" bind:this={root}>
  <h3>Invite your team</h3>
  <div data-slot="invite-form-box" data-bad={state.bad ? '' : undefined}>
    {#each state.chips as c (c.id)}
      <span data-slot="invite-form-chip" data-bad={c.bad ? '' : undefined}>
        {c.email}
        <button type="button" aria-label={'Remove ' + c.email} onclick={() => controller.remove(c.email)}>×</button>
      </span>
    {/each}
    <input type="email" data-slot="invite-form-input" aria-label="Email addresses" multiple placeholder={state.placeholder} />
  </div>
  <div data-slot="invite-form-row">
    <div data-slot="invite-form-roles" role="group" aria-label="Role">
      {#each state.roles as r (r.id)}
        <button type="button" aria-pressed={r.on ? 'true' : 'false'} onclick={() => controller.setRoleTo(r.id)}>{r.label}</button>
      {/each}
    </div>
    <button type="button" data-slot="button" data-variant="solid" disabled={!state.canSend} onclick={() => controller.send()}>{state.sendLabel}</button>
  </div>
  {#if state.anySent}
    <ul data-slot="invite-form-sent">
      {#each state.sent as s (s.id)}
        <li style:--i={s.i}><span>{s.email}</span><small>{s.role} · pending</small></li>
      {/each}
    </ul>
  {/if}
</section>
