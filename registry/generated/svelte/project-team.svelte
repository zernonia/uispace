<script lang="ts">
  // Generated from registry/project-team/project-team.spec.mjs: edit the spec, then run `pnpm generate`.
  // A project and its people: hover the work for a preview and the faces for who they are.
  import { onMount, untrack } from 'svelte'
  import { createProjectTeam, type PreviewItem, type TooltipPerson } from '@uispace/core/blocks/project-team'
  import HoverPreview from './hover-preview.svelte'
  import AnimatedTooltip from './animated-tooltip.svelte'

  let { heading, subheading, projects, people, note, class: className }: {
    heading?: string
    subheading?: string
    projects: PreviewItem[]
    people: TooltipPerson[]
    note?: string
    class?: string
  } = $props()

  const controller = createProjectTeam({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    projects: untrack(() => projects),
    people: untrack(() => people),
    note: untrack(() => note),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setProjects(projects))
  $effect(() => controller.setPeople(people))
  $effect(() => controller.setNote(note))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'project-team', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="project-team" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="project-team-grid">
    <article data-slot="block-panel" data-panel="work">
      <header data-slot="block-panel-head"><h3>Selected work</h3></header>
      <HoverPreview items={view.projects} />
    </article>
    <div data-slot="project-team-people">
      <small>{view.count}</small>
      <AnimatedTooltip items={view.people} />
      <p>{view.note}</p>
    </div>
  </div>
</section>
