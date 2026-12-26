<script lang="ts">
  // Generated from registry/hero-projects/hero-projects.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero for a portfolio: a list of projects beside one large photo, which wipes to the project under the pointer or the arrow keys.
  import { onMount, untrack } from 'svelte'
  import { createHeroProjects, type ProjectItem } from '@uispace/core/blocks/hero-projects'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { heading, subheading, primary, note, projects, label, onaction, onview, class: className }: {
    heading: string
    subheading?: string
    primary?: string
    note?: string
    projects: ProjectItem[]
    label?: string
    onaction?: (event: { action: 'primary' }) => void
    onview?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createHeroProjects({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    primary: untrack(() => primary),
    note: untrack(() => note),
    projects: untrack(() => projects),
    label: untrack(() => label),
    onAction: (event) => onaction?.(event),
    onView: (event) => onview?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setNote(note))
  $effect(() => controller.setProjects(projects))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-projects', controller: controller, agent: {'actions':{'show':'Show a project’s photo: pass its id.','act':'Follow the button.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-projects" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-projects-side">
    <h1>{view.heading}</h1>
    {#if view.subheading}
      <p data-slot="hero-projects-subheading">{view.subheading}</p>
    {/if}
    <RadioGroup data-part="hero-projects-list" aria-label={view.label} value={view.active} onValueChange={($value: any) => controller.show($value)}>
      {#each view.projects as p (p.id)}
        <Radio data-project={p.id} value={p.id}>
          <span><b>{p.name}</b><small>{p.text}</small></span>
          {#if p.year}
            <time>{p.year}</time>
          {/if}
        </Radio>
      {/each}
    </RadioGroup>
    <div data-slot="hero-projects-foot">
      <button type="button" data-slot="button" data-variant="solid" data-size="lg" onclick={() => controller.act()}>{view.primary}</button>
      {#if view.note}
        <p>{view.note}</p>
      {/if}
    </div>
  </div>
  <div data-slot="hero-projects-photos">
    {#each view.projects as p (p.id)}
      <img draggable="false" decoding="async" src={p.image} alt={p.alt} data-on={p.on ? '' : undefined} aria-hidden={p.hidden ? 'true' : undefined} style:--z={p.z} />
    {/each}
  </div>
</section>
