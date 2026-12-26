<script lang="ts">
  // Generated from registry/community-globe/community-globe.spec.mjs: edit the spec, then run `pnpm generate`.
  // Where the members of a community are, on a turning globe, beside a list with each one’s local time; “Awake now” keeps only those in daytime, and choosing a member turns the globe to them.
  import { onMount, untrack } from 'svelte'
  import { createCommunityGlobe, type GeoInput, type CommunityMember } from '@uispace/maps/blocks/community-globe'
  import GlobeMap from './globe-map.svelte'

  let { heading, subheading, geo, members, awakeOnly, onselect, class: className }: {
    heading?: string
    subheading?: string
    geo: GeoInput
    members: CommunityMember[]
    awakeOnly?: boolean
    onselect?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createCommunityGlobe({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    geo: untrack(() => geo),
    members: untrack(() => members),
    awakeOnly: untrack(() => awakeOnly),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setGeo(geo))
  $effect(() => controller.setMembers(members))
  $effect(() => controller.setAwakeOnly(awakeOnly))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'community-globe', controller: controller, agent: {'actions':{'select':'Turn the globe to a member: pass their id.','toggleAwake':'Keep only members in daytime, or show everyone again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="community-globe" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="community-globe-grid">
    <div data-slot="community-globe-stage">
      <GlobeMap geo={view.geo} markers={view.markers} selected={view.selected} still={view.still} list={false} onselect={($event) => controller.select($event.id)} />
    </div>
    <article data-slot="block-panel" data-panel="members">
      <header data-slot="block-panel-head">
        <h3>Members</h3>
        <button type="button" data-slot="community-globe-awake" aria-pressed={view.awakeOnly ? 'true' : 'false'} onclick={() => controller.toggleAwake()}>Awake now</button>
      </header>
      <ul data-slot="community-globe-list">
        {#each view.members as m (m.id)}
          <li>
            <button type="button" aria-pressed={m.on ? 'true' : 'false'} onclick={() => controller.select(m.id)}>
              <span data-slot="community-globe-avatar" aria-hidden="true">
                {#if m.photo}
                  <img alt="" decoding="async" src={m.photo} />
                {/if}
                {m.initials}
              </span>
              <span aria-hidden="true"><b>{m.name}</b><small>{m.city} · {m.role}</small></span>
              <span data-slot="community-globe-time" aria-hidden="true" data-awake={m.awake ? '' : undefined}><b>{m.time}</b><small>{m.state}</small></span>
              <span data-slot="sr-only">{m.label}</span>
            </button>
          </li>
        {/each}
      </ul>
    </article>
  </div>
  <p data-slot="block-note" data-bar="">{view.count} · {view.awakeCount}</p>
</section>
