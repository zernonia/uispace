<script lang="ts">
  // Generated from registry/animated-beam/animated-beam.spec.mjs: edit the spec, then run `pnpm generate`.
  // Sources, a hub and targets joined by curved paths that pulses of light run along, for “how it connects” diagrams.
  import { onMount, untrack } from 'svelte'
  import { createAnimatedBeam, type BeamNode } from '@uispace/core/animated-beam'

  let { from, to, hub, class: className }: {
    from: BeamNode[]
    to: BeamNode[]
    hub?: string
    class?: string
  } = $props()

  const controller = createAnimatedBeam({
    from: untrack(() => from),
    to: untrack(() => to),
    hub: untrack(() => hub),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setFrom(from))
  $effect(() => controller.setTo(to))
  $effect(() => controller.setHub(hub))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'animated-beam', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="animated-beam" data-us="" bind:this={root} class={className}>
  <svg data-slot="animated-beam-paths" aria-hidden="true" viewBox={'0 0 ' + view.width + ' ' + view.height}>
    {#each view.paths as p (p.id)}
      <g>
        <path data-slot="animated-beam-path" d={p.d}></path>
        <path data-slot="animated-beam-pulse" pathLength="100" d={p.d} style:--delay={p.delay}></path>
      </g>
    {/each}
  </svg>
  <ul data-slot="animated-beam-column" data-side="from">
    {#each view.from as n (n.id)}
      <li data-slot="animated-beam-node" data-side="from" data-id={n.id}>
        <span data-slot="animated-beam-icon" aria-hidden="true">{n.icon ?? n.label[0]}</span>
        <span>{n.label}</span>
      </li>
    {/each}
  </ul>
  <div data-slot="animated-beam-hub">{view.hub}</div>
  <ul data-slot="animated-beam-column" data-side="to">
    {#each view.to as n (n.id)}
      <li data-slot="animated-beam-node" data-side="to" data-id={n.id}>
        <span data-slot="animated-beam-icon" aria-hidden="true">{n.icon ?? n.label[0]}</span>
        <span>{n.label}</span>
      </li>
    {/each}
  </ul>
</div>
