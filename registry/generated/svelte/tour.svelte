<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // A guided walk through an interface: a spotlight glides from target to target with a card explaining each.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTour, type TourStep } from '@uiverse/core/tour'

  let { steps, onfinish, children }: {
    steps: TourStep[]
    onfinish?: (event: { completed: boolean }) => void
    children?: Snippet
  } = $props()

  const controller = createTour({
    steps: untrack(() => steps),
    onFinish: (event) => onfinish?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSteps(steps))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="tour" bind:this={root} data-open={state.open ? '' : undefined}>
  <div data-slot="tour-stage">
    {@render children?.()}
    {#if state.open}
      <div data-slot="tour-layer">
        <div data-slot="tour-spotlight" aria-hidden="true"></div>
        <div role="dialog" aria-modal="false" tabindex="-1" data-slot="tour-card" aria-label={state.step?.title ?? 'Tour'}>
          <div data-slot="tour-count">{state.number} of {state.count}</div>
          <div data-slot="tour-title">{state.step?.title ?? ''}</div>
          <p data-slot="tour-body">{state.step?.body ?? ''}</p>
          <div data-slot="tour-actions">
            <button type="button" data-slot="tour-skip" onclick={() => controller.close()}>Skip</button>
            {#if !state.first}
              <button type="button" data-slot="tour-back" onclick={() => controller.back()}>Back</button>
            {/if}
            <button type="button" data-slot="tour-next" onclick={() => controller.next()}>{state.last ? 'Done' : 'Next'}</button>
          </div>
        </div>
      </div>
    {:else}
      <button type="button" data-slot="tour-start" onclick={() => controller.start()}>Take the tour</button>
    {/if}
  </div>
</div>
