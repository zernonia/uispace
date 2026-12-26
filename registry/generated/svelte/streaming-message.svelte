<script lang="ts">
  // Generated from registry/streaming-message/streaming-message.spec.mjs: edit the spec, then run `pnpm generate`.
  // An AI answer that writes itself in, word by word, as real markdown at a steady pace. Then copy it, rate it, try again, or go back to the last answer.
  import { onMount, untrack } from 'svelte'
  import { createStreamingMessage } from '@uispace/core/streaming-message'

  let { answers, index, streaming, speed, writeIn, onretry, onrate, onanswerchange, class: className }: {
    answers: string[]
    index?: number
    streaming?: boolean
    speed?: number
    writeIn?: boolean
    onretry?: (event: object) => void
    onrate?: (event: { value: 'up' | 'down' | null }) => void
    onanswerchange?: (event: { index: number }) => void
    class?: string
  } = $props()

  const controller = createStreamingMessage({
    answers: untrack(() => answers),
    index: untrack(() => index),
    streaming: untrack(() => streaming),
    speed: untrack(() => speed),
    writeIn: untrack(() => writeIn),
    onRetry: (event) => onretry?.(event),
    onRate: (event) => onrate?.(event),
    onAnswerChange: (event) => onanswerchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setAnswers(answers))
  $effect(() => controller.setIndex(index))
  $effect(() => controller.setStreaming(streaming))
  $effect(() => controller.setSpeed(speed))
  $effect(() => controller.setWriteIn(writeIn))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'streaming-message', controller: controller, agent: {'actions':{'copy':'Copy the answer.','retry':'Ask for another answer.','rate':'Rate the answer: pass \'up\' or \'down\'.','turn':'Show the answer before (-1) or after (1).','skip':'Show the rest at once.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<article data-slot="streaming-message" data-us="" bind:this={root} data-busy={view.busy ? '' : undefined} aria-busy={view.busy ? 'true' : 'false'} class={className}>
  <div data-slot="streaming-message-text"></div>
  <footer data-slot="streaming-message-actions" inert={view.busy ? true : undefined}>
    {#if view.many}
      <span data-slot="streaming-message-turn">
        <button type="button" data-icon="back" aria-label="Previous answer" disabled={view.first} onclick={() => controller.turn(-1)}></button>
        <span aria-live="polite">{view.place}</span>
        <button type="button" data-icon="on" aria-label="Next answer" disabled={view.last} onclick={() => controller.turn(1)}></button>
      </span>
    {/if}
    <button type="button" data-icon={view.copied ? 'done' : 'copy'} aria-label={view.copied ? 'Copied' : 'Copy'} onclick={() => controller.copy()}></button>
    <button type="button" data-icon="up" aria-label="Good answer" aria-pressed={view.up ? 'true' : 'false'} onclick={() => controller.rate('up')}></button>
    <button type="button" data-icon="down" aria-label="Bad answer" aria-pressed={view.down ? 'true' : 'false'} onclick={() => controller.rate('down')}></button>
    <button type="button" data-icon="retry" aria-label="Try again" onclick={() => controller.retry()}></button>
  </footer>
</article>
