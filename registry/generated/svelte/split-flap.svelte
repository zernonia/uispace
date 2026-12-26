<script lang="ts">
  // Generated from registry/split-flap/split-flap.spec.mjs: edit the spec, then run `pnpm generate`.
  // An old station departures board: every letter falls through the ones before it until it finds its own.
  import { onMount, untrack } from 'svelte'
  import { createSplitFlap } from '@uispace/core/split-flap'

  let { lines, columns, speed, label, onsettle, class: className }: {
    lines: string[]
    columns?: number
    speed?: number
    label?: string
    onsettle?: (event: object) => void
    class?: string
  } = $props()

  const controller = createSplitFlap({
    lines: untrack(() => lines),
    columns: untrack(() => columns),
    speed: untrack(() => speed),
    label: untrack(() => label),
    onSettle: (event) => onsettle?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLines(lines))
  $effect(() => controller.setColumns(columns))
  $effect(() => controller.setSpeed(speed))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'split-flap', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="split-flap" role="group" data-us="" bind:this={root} aria-label={view.label} class={className} style:--cols={view.columns}>
  <p data-slot="sr-only" aria-live="polite">{view.text}</p>
  {#each view.rows as r (r.id)}
    <div data-slot="split-flap-row" aria-hidden="true">
      {#each r.cells as c (c.id)}
        <span data-slot="split-flap-cell" data-cell={c.id}>
          <i data-half="top"></i>
          <i data-half="bottom"></i>
          <i data-half="top" data-leaf="fall"></i>
          <i data-half="bottom" data-leaf="land"></i>
        </span>
      {/each}
    </div>
  {/each}
</div>
