<script lang="ts">
  // Generated from registry/scroll-beam/scroll-beam.spec.mjs: edit the spec, then run `pnpm generate`.
  // A line of light that draws itself down the page as you read, lighting each stop as it passes.
  import { onMount, untrack } from 'svelte'
  import { createScrollBeam, type BeamStop } from '@uispace/core/scroll-beam'

  let { stops, at, label, onreach, class: className }: {
    stops: BeamStop[]
    at?: number
    label?: string
    onreach?: (event: { id: string; index: number }) => void
    class?: string
  } = $props()

  const controller = createScrollBeam({
    stops: untrack(() => stops),
    at: untrack(() => at),
    label: untrack(() => label),
    onReach: (event) => onreach?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setStops(stops))
  $effect(() => controller.setAt(at))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'scroll-beam', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="scroll-beam" data-us="" bind:this={root} class={className}>
  <svg data-slot="scroll-beam-line" aria-hidden="true" width="40" height={view.height}>
    <path data-slot="scroll-beam-track" d={view.d}></path>
    <path data-slot="scroll-beam-light" d={view.d}></path>
    <g data-slot="scroll-beam-head"><circle r="9"></circle><circle r="4"></circle></g>
  </svg>
  <ol data-slot="scroll-beam-stops" aria-label={view.label}>
    {#each view.stops as x (x.id)}
      <li data-slot="scroll-beam-stop" data-on={x.on ? '' : undefined}>
        <span data-slot="scroll-beam-dot" aria-hidden="true"></span>
        <div>
          {#if x.label}
            <small>{x.label}</small>
          {/if}
          <h3>{x.title}</h3>
          {#if x.text}
            <p>{x.text}</p>
          {/if}
          {#if x.image}
            <img alt="" decoding="async" src={x.image} />
          {/if}
        </div>
      </li>
    {/each}
  </ol>
</div>
