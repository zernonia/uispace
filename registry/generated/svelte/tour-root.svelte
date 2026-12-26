<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // The tour as parts: holds the steps (`steps`, each with a `target` selector inside it) and reports `finish`. Its children are your interface, with a Start and a Popup among them.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTour, type TourStep } from '@uispace/core/tour'
  import { setTourContext } from './tour-context'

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
  setTourContext({ controller, get state() { return (view) } })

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

<div data-slot="tour" data-us="" bind:this={root} data-open={view.open ? '' : undefined} class={className}><div data-slot="tour-stage">{@render children?.()}</div></div>
