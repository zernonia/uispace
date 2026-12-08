<script lang="ts">
  // Generated from registry/timer/timer.spec.mjs: edit the spec, then run `pnpm generate`.
  // A countdown with a draining ring, start, pause and reset, and a pulse when time is up.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTimer } from '@uiverse/core/timer'

  let { duration, oncomplete }: {
    duration: number
    oncomplete?: (event: { duration: number }) => void
  } = $props()

  const controller = createTimer({
    duration: untrack(() => duration),
    onComplete: (event) => oncomplete?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setDuration(duration))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="timer" bind:this={root} data-running={state.running ? '' : undefined} data-done={state.done ? '' : undefined} style:--timer-progress={state.progress}>
  <div data-slot="timer-face" role="timer" aria-label={state.label}>
    <span data-slot="timer-ring" aria-hidden="true"></span>
    <span data-slot="timer-text">{state.text}</span>
  </div>
  <div data-slot="timer-actions">
    <button type="button" data-slot="timer-toggle" onclick={() => controller.toggle()}>{state.running ? 'Pause' : 'Start'}</button>
    <button type="button" data-slot="timer-reset" onclick={() => controller.reset()}>Reset</button>
  </div>
</div>
