<script lang="ts">
  // Generated from registry/terminal/terminal.spec.mjs: edit the spec, then run `pnpm generate`.
  // A terminal window that types out commands and prints their output line by line, with a blinking cursor.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTerminal, type TerminalLine } from '@uiverse/core/terminal'

  let { lines, heading }: {
    lines: TerminalLine[]
    heading?: string
  } = $props()

  const controller = createTerminal({
    lines: untrack(() => lines),
    heading: untrack(() => heading),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLines(lines))
  $effect(() => controller.setHeading(heading))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="terminal" bind:this={root} data-done={state.done ? '' : undefined}>
  <div data-slot="terminal-bar">
    <span data-slot="terminal-dots" aria-hidden="true"></span>
    <span data-slot="terminal-title">{state.title}</span>
    <button type="button" data-slot="terminal-replay" aria-label="Replay" onclick={() => controller.replay()}>↻</button>
  </div>
  <div data-slot="terminal-body" role="log" aria-live="polite">
    {#each state.rows as row (row.id)}
      <div data-slot="terminal-line" data-kind={row.kind} data-typing={row.typing ? '' : undefined}>{row.text}</div>
    {/each}
    {#if state.done}
      <div data-slot="terminal-line" data-kind="command" data-typing></div>
    {/if}
  </div>
</div>
