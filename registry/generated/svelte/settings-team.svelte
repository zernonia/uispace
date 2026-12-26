<script lang="ts">
  // Generated from registry/settings-team/settings-team.spec.mjs: edit the spec, then run `pnpm generate`.
  // Team settings: invite people (they join the list at once), change roles, remove people, and see the seats used.
  import { onMount, untrack } from 'svelte'
  import { createSettingsTeam, type Member } from '@uispace/core/blocks/settings-team'
  import AvatarStack from './avatar-stack.svelte'
  import InviteForm from './invite-form.svelte'
  import MemberList from './member-list.svelte'

  let { heading, subheading, members, seats, domain, oninvite, onremove, class: className }: {
    heading?: string
    subheading?: string
    members: Member[]
    seats?: number
    domain?: string
    oninvite?: (event: { emails: string[]; role: 'admin' | 'member' | 'viewer' }) => void
    onremove?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createSettingsTeam({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    members: untrack(() => members),
    seats: untrack(() => seats),
    domain: untrack(() => domain),
    onInvite: (event) => oninvite?.(event),
    onRemove: (event) => onremove?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setMembers(members))
  $effect(() => controller.setSeats(seats))
  $effect(() => controller.setDomain(domain))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-team', controller: controller, agent: {'actions':{'invite':'Invite people to the team: pass a list of email addresses and a role (\'admin\', \'member\' or \'viewer\').','remove':'Remove a person from the team: pass their id.','role':'Change a person’s role: pass their id and \'admin\', \'member\' or \'viewer\'.'},'confirm':{'invite':'Invite people to the team.','remove':'Remove a person from the team.','role':'Change a person’s role.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="settings-team" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="settings-team-seats">
    <AvatarStack items={view.avatars} max={5} />
    <div>
      <b>{view.seatsText}</b>
      <span data-slot="block-meter" aria-hidden="true" data-full={view.full ? '' : undefined} style:--used={view.used}><i></i></span>
    </div>
  </div>
  <div data-slot="settings-team-grid">
    <InviteForm domain={view.domain} oninvite={($event) => controller.invite($event.emails, $event.role)} />
    <MemberList members={view.members} onremove={($event) => controller.remove($event.id)} onrolechange={($event) => controller.role($event.id, $event.role)} />
  </div>
</section>
