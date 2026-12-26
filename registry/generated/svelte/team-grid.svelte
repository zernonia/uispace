<script lang="ts">
  // Generated from registry/team-grid/team-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // The people behind the product, as cards that turn over on hover or focus to show a line about each person.
  import { onMount, untrack } from 'svelte'
  import { createTeamGrid, type Member } from '@uispace/core/blocks/team-grid'

  let { title, subtitle, members, class: className }: {
    title: string
    subtitle?: string
    members: Member[]
    class?: string
  } = $props()

  const controller = createTeamGrid({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    members: untrack(() => members),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setMembers(members))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'team-grid', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="team-grid" data-block="" data-us="" bind:this={root} class={className}>
  <header data-slot="block-head"><h2>{view.title}</h2><p>{view.subtitle}</p></header>
  <ul data-slot="team-grid-list">
    {#each view.members as m (m.id)}
      <li data-slot="team-grid-card" style:--member-color={m.color}>
        <button type="button" data-slot="team-grid-inner">
          <div data-slot="team-grid-front">
            <span data-slot="team-grid-avatar" aria-hidden="true">
              {#if m.avatar}
                <img data-slot="team-grid-image" alt="" draggable="false" decoding="async" src={m.avatar} />
              {/if}
              {m.initials}
            </span>
            <b>{m.name}</b>
            <small>{m.role}</small>
          </div>
          <div data-slot="team-grid-back"><p>{m.bio}</p></div>
        </button>
      </li>
    {/each}
  </ul>
</section>
