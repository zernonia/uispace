<script lang="ts">
  // Generated from registry/invite-form/invite-form.spec.mjs: edit the spec, then run `pnpm generate`.
  // Invite teammates: addresses become chips as you type (bad ones turn red and shake), pick a role, send, and the invites slide into the pending list.
  import { onMount, untrack } from 'svelte'
  import { createInviteForm } from '@uispace/core/invite-form'

  let { roles, domain, oninvite, class: className }: {
    roles?: ('admin' | 'member' | 'viewer')[]
    domain?: string
    oninvite?: (event: { emails: string[]; role: 'admin' | 'member' | 'viewer' }) => void
    class?: string
  } = $props()

  const controller = createInviteForm({
    roles: untrack(() => roles),
    domain: untrack(() => domain),
    onInvite: (event) => oninvite?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setRoles(roles))
  $effect(() => controller.setDomain(domain))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'invite-form', controller: controller, agent: {'actions':{'add':'Add an email address (or several, separated by commas) to the invitations.','remove':'Take an email address off the list.','setRoleTo':'The role the invited people get, by its name.','send':'Send the invitations.'},'confirm':{'send':'Send the invitations.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="invite-form" data-us="" bind:this={root} class={className}>
  <h3>Invite your team</h3>
  <div data-slot="invite-form-box" data-bad={view.bad ? '' : undefined}>
    {#each view.chips as c (c.id)}
      <span data-slot="invite-form-chip" data-bad={c.bad ? '' : undefined}>
        {c.email}
        <button type="button" aria-label={'Remove ' + c.email} onclick={() => controller.remove(c.email)}>×</button>
      </span>
    {/each}
    <input type="email" data-slot="invite-form-input" aria-label="Email addresses" multiple placeholder={view.placeholder} />
  </div>
  <div data-slot="invite-form-row">
    <div data-slot="invite-form-roles" role="group" aria-label="Role">
      {#each view.roles as r (r.id)}
        <button type="button" aria-pressed={r.on ? 'true' : 'false'} onclick={() => controller.setRoleTo(r.id)}>{r.label}</button>
      {/each}
    </div>
    <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Send the invitations." disabled={!view.canSend} onclick={() => controller.send()}>{view.sendLabel}</button>
  </div>
  {#if view.anySent}
    <ul data-slot="invite-form-sent">
      {#each view.sent as s (s.id)}
        <li style:--i={s.i}><span>{s.email}</span><small>{s.role} · pending</small></li>
      {/each}
    </ul>
  {/if}
</section>
