<script lang="ts">
  // Generated from registry/timer/timer.spec.mjs: edit the spec, then run `pnpm generate`.
  // A countdown with a draining ring, start, pause and reset, and a pulse when time is up.
  import { onMount, untrack } from 'svelte'
  import { createTimer } from '@uispace/core/timer'

  let { duration, oncomplete, class: className }: {
    duration: number
    oncomplete?: (event: { duration: number }) => void
    class?: string
  } = $props()

  const controller = createTimer({
    duration: untrack(() => duration),
    onComplete: (event) => oncomplete?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setDuration(duration))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'timer', controller: controller, agent: {'actions':{'toggle':'Start the countdown, or pause it.','reset':'Put the countdown back to the start.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="timer" data-us="" bind:this={root} data-running={view.running ? '' : undefined} data-done={view.done ? '' : undefined} class={className} style:--timer-progress={view.progress}>
  <div data-slot="timer-face" role="timer" aria-label={view.label}>
    <span data-slot="timer-ring" aria-hidden="true"></span>
    <span data-slot="timer-text">{view.text}</span>
  </div>
  <div data-slot="timer-actions">
    <button type="button" data-slot="timer-toggle" onclick={() => controller.toggle()}>{view.running ? 'Pause' : 'Start'}</button>
    <button type="button" data-slot="timer-reset" onclick={() => controller.reset()}>Reset</button>
  </div>
</div>
