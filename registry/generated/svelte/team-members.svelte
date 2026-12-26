<script lang="ts">
  // Generated from registry/team-members/team-members.spec.mjs: edit the spec, then run `pnpm generate`.
  // The team as cards dealt in one after another; each flips over to say what the person does and where they are.
  import { onMount, untrack } from 'svelte'
  import { createTeamMembers, type Person } from '@uispace/core/blocks/team-members'

  let { heading, subheading, people, class: className }: {
    heading: string
    subheading?: string
    people: Person[]
    class?: string
  } = $props()

  const controller = createTeamMembers({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    people: untrack(() => people),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPeople(people))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'team-members', controller: controller, agent: {'actions':{'flip':'Turn a person’s card over: pass their id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="team-members" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  <ul data-slot="team-members-grid">
    {#each view.people as x (x.id)}
      <li data-slot="team-members-card" data-flipped={x.flipped ? '' : undefined} style:--i={x.i} style:--hue={x.hue}>
        <button type="button" aria-pressed={x.flipped ? 'true' : 'false'} onclick={() => controller.flip(x.id)}>
          <span data-slot="team-members-front">
            <span data-slot="team-members-photo" aria-hidden="true">
              <i></i>
              <b>{x.initials}</b>
              {#if x.avatar}
                <img data-slot="team-members-image" alt="" draggable="false" decoding="async" src={x.avatar} />
              {/if}
            </span>
            <b>{x.name}</b>
            <small>{x.role}</small>
          </span>
          <span data-slot="team-members-back">
            <b>{x.name}</b>
            <span>{x.bio}</span>
            {#if x.location}
              <small>📍 {x.location}</small>
            {/if}
          </span>
        </button>
      </li>
    {/each}
  </ul>
</section>
