<script lang="ts">
  // Generated from registry/progress-ring/progress-ring.spec.mjs: edit the spec, then run `pnpm generate`.
  // A circular meter whose arc springs to the value while the number counts along.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createProgressRing } from '@uiverse/core/progress-ring'

  let { value, max }: {
    value: number
    max?: number
  } = $props()

  const controller = createProgressRing({
    value: untrack(() => value),
    max: untrack(() => max),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setMax(max))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="progress-ring" role="progressbar" aria-label="Progress" aria-valuemin="0" bind:this={root} aria-valuemax={state.max} aria-valuenow={state.value}><span data-slot="progress-ring-value">{state.label}</span></div>
