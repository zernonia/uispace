<script lang="ts">
  // Generated from registry/team-skills/team-skills.spec.mjs: edit the spec, then run `pnpm generate`.
  // Team skills: pick a person and the radar compares them with the team average.
  import { onMount, untrack } from 'svelte'
  import { createTeamSkills, type SkillPerson } from '@uispace/core/blocks/team-skills'
  import RadarChart from './radar-chart.svelte'

  let { heading, subheading, people, skills, person, onpick, class: className }: {
    heading?: string
    subheading?: string
    people: SkillPerson[]
    skills: string[]
    person?: string
    onpick?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createTeamSkills({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    people: untrack(() => people),
    skills: untrack(() => skills),
    person: untrack(() => person),
    onPick: (event) => onpick?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPeople(people))
  $effect(() => controller.setSkills(skills))
  $effect(() => controller.setPerson(person))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'team-skills', controller: controller, agent: {'actions':{'pick':'Compare one person with the team: pass their id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="team-skills" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="team-skills-grid">
    <ul data-slot="team-skills-people">
      {#each view.list as x (x.id)}
        <li>
          <button type="button" aria-pressed={x.on ? 'true' : 'false'} onclick={() => controller.pick(x.id)}>
            <span data-slot="social-post-avatar" aria-hidden="true">
              {#if x.avatar}
                <img alt="" decoding="async" src={x.avatar} />
              {/if}
              {x.initials}
            </span>
            <span><b>{x.name}</b><small>{x.role}</small></span>
          </button>
        </li>
      {/each}
    </ul>
    <article data-slot="block-panel" data-panel="radar">
      <header data-slot="block-panel-head">
        <h3>{view.name}</h3>
        <span data-slot="block-note">{view.role}</span>
      </header>
      <RadarChart series={view.series} data={view.rows} max={100} />
      <p data-slot="block-note" aria-live="polite">{view.best}</p>
    </article>
  </div>
</section>
