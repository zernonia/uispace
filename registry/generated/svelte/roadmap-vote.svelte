<script lang="ts">
  // Generated from registry/roadmap-vote/roadmap-vote.spec.mjs: edit the spec, then run `pnpm generate`.
  // A roadmap you rank: drag features into your order, see where each stands, and save your vote.
  import { onMount, untrack } from 'svelte'
  import { createRoadmapVote, type SortableItem, type Step } from '@uispace/core/blocks/roadmap-vote'
  import SortableList from './sortable-list.svelte'
  import Steps from './steps.svelte'

  let { heading, subheading, items, stages, stage, onreorder, class: className }: {
    heading?: string
    subheading?: string
    items: SortableItem[]
    stages: Step[]
    stage?: number
    onreorder?: (event: { ids: string[] }) => void
    class?: string
  } = $props()

  const controller = createRoadmapVote({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    items: untrack(() => items),
    stages: untrack(() => stages),
    stage: untrack(() => stage),
    onReorder: (event) => onreorder?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setStages(stages))
  $effect(() => controller.setStage(stage))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'roadmap-vote', controller: controller, agent: {'actions':{'save':'Save the vote in its current order.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="roadmap-vote" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="roadmap-vote-grid">
    <article data-slot="block-panel" data-panel="rank">
      <header data-slot="block-panel-head"><h3>Drag to rank</h3></header>
      <SortableList items={view.items} onreorder={($event) => controller.reorder($event.items)} />
      <div data-slot="block-actions">
        <small aria-live="polite">{view.top}</small>
        <button type="button" data-slot="button" data-variant="solid" disabled={!view.changed || view.saved} onclick={() => controller.save()}>{view.saveLabel}</button>
      </div>
    </article>
    <article data-slot="block-panel" data-panel="stage">
      <header data-slot="block-panel-head"><h3>Where we are</h3></header>
      <Steps items={view.stages} current={view.stage} />
    </article>
  </div>
</section>
