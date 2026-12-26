<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // A guided walk through an interface: a spotlight glides from target to target with a card explaining each.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTour, type TourStep } from '@uispace/core/tour'

  let { steps, onfinish, children, class: className }: {
    steps: TourStep[]
    onfinish?: (event: { completed: boolean }) => void
    children?: Snippet
    class?: string
  } = $props()

  const controller = createTour({
    steps: untrack(() => steps),
    onFinish: (event) => onfinish?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSteps(steps))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'tour', controller: controller, agent: {'actions':{'start':'Start the tour.','next':'Go to the next stop.','back':'Go back a stop.','finish':'Finish the tour.','close':'Close the tour where it is.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="tour" data-us="" bind:this={root} data-open={view.open ? '' : undefined} class={className}>
  <div data-slot="tour-stage">
    {@render children?.()}
    {#if view.open}
      <div data-slot="tour-layer">
        <div data-slot="tour-spotlight" aria-hidden="true"></div>
        <div role="dialog" aria-modal="false" tabindex="-1" data-slot="tour-card" aria-label={view.step?.title ?? 'Tour'}>
          <div data-slot="tour-count">{view.number} of {view.count}</div>
          <div data-slot="tour-title">{view.step?.title ?? ''}</div>
          <p data-slot="tour-body">{view.step?.body ?? ''}</p>
          <div data-slot="tour-actions">
            <button type="button" data-slot="tour-skip" onclick={() => controller.close()}>Skip</button>
            {#if !view.first}
              <button type="button" data-slot="tour-back" onclick={() => controller.back()}>Back</button>
            {/if}
            <button type="button" data-slot="tour-next" onclick={() => controller.next()}>{view.last ? 'Done' : 'Next'}</button>
          </div>
        </div>
      </div>
    {:else}
      <button type="button" data-slot="tour-start" onclick={() => controller.start()}>Take the tour</button>
    {/if}
  </div>
</div>
