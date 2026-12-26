<script lang="ts">
  // Generated from registry/terminal/terminal.spec.mjs: edit the spec, then run `pnpm generate`.
  // A terminal window that types out commands and prints their output line by line, with a blinking cursor.
  import { onMount, untrack } from 'svelte'
  import { createTerminal, type TerminalLine } from '@uispace/core/terminal'

  let { lines, heading, class: className }: {
    lines: TerminalLine[]
    heading?: string
    class?: string
  } = $props()

  const controller = createTerminal({
    lines: untrack(() => lines),
    heading: untrack(() => heading),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLines(lines))
  $effect(() => controller.setHeading(heading))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'terminal', controller: controller, agent: {'actions':{'replay':'Play the terminal session again from the start.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="terminal" data-us="" bind:this={root} data-done={view.done ? '' : undefined} class={className}>
  <div data-slot="terminal-bar">
    <span data-slot="terminal-dots" aria-hidden="true"></span>
    <span data-slot="terminal-title">{view.title}</span>
    <button type="button" data-slot="terminal-replay" aria-label="Replay" onclick={() => controller.replay()}>↻</button>
  </div>
  <div data-slot="terminal-body" role="log" aria-live="polite">
    {#each view.rows as row (row.id)}
      <div data-slot="terminal-line" data-kind={row.kind} data-typing={row.typing ? '' : undefined}>{row.text}</div>
    {/each}
    {#if view.done}
      <div data-slot="terminal-line" data-kind="command" data-typing=""></div>
    {/if}
  </div>
</div>
