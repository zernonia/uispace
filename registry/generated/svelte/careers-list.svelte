<script lang="ts">
  // Generated from registry/careers-list/careers-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Open roles with team chips and a search that filter as you type, a count that follows, and rows whose arrow slides on hover.
  import { onMount, untrack } from 'svelte'
  import { createCareersList, type Job } from '@uispace/core/blocks/careers-list'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { heading, subheading, jobs, onapply, class: className }: {
    heading: string
    subheading?: string
    jobs: Job[]
    onapply?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createCareersList({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    jobs: untrack(() => jobs),
    onApply: (event) => onapply?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setJobs(jobs))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'careers-list', controller: controller, agent: {'actions':{'team':'Show one team’s roles: pass the team id from view.','apply':'Start an application for a role: pass the role id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="careers-list" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  <div data-slot="careers-list-tools">
    <RadioGroup data-part="careers-list-teams" data-variant="chips" aria-label="Team" value={view.teamPick} onValueChange={($value: any) => controller.team($value)}>
      {#each view.teams as t (t.id)}
        <Radio value={t.id}>{t.label}<small>{t.n}</small></Radio>
      {/each}
    </RadioGroup>
    <label data-slot="careers-list-search">
      <span aria-hidden="true"></span>
      <input type="search" placeholder="Search roles" aria-label="Search roles" />
    </label>
  </div>
  <p data-slot="careers-list-count" aria-live="polite">{view.count}</p>
  <ul data-slot="careers-list-jobs">
    {#each view.jobs as j (j.id)}
      <li style:--i={j.i}>
        <button type="button" data-slot="careers-list-job" onclick={() => controller.apply(j.id)}>
          <span data-slot="careers-list-title">
            <b>{j.title}</b>
            {#if j.isNew}
              <em>New</em>
            {/if}
          </span>
          <span data-slot="careers-list-team">{j.team}</span>
          <span data-slot="careers-list-where">{j.location} · {j.type}</span>
          <i aria-hidden="true"></i>
        </button>
      </li>
    {/each}
  </ul>
  {#if view.empty}
    <p data-slot="careers-list-empty">No roles match. Try another team or search.</p>
  {/if}
</section>
