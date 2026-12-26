<script lang="ts">
  // Generated from registry/live-cursors/live-cursors.spec.mjs: edit the spec, then run `pnpm generate`.
  // Live cursors: teammates’ pointers drift over a shared canvas with their names, gliding on springs to wherever they look next; yours gets a label when you move in.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLiveCursors, type Peer } from '@uispace/core/live-cursors'

  let { peers, you, children, class: className }: {
    peers: Peer[]
    you?: string
    children?: Snippet
    class?: string
  } = $props()

  const controller = createLiveCursors({
    peers: untrack(() => peers),
    you: untrack(() => you),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setPeers(peers))
  $effect(() => controller.setYou(you))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'live-cursors', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="live-cursors" data-us="" bind:this={root} class={className}>
  <div data-slot="live-cursors-area" data-me={view.me ? '' : undefined}>
    {@render children?.()}
    {#each view.peers as p (p.id)}
      <span data-slot="live-cursors-peer" aria-hidden="true" style:--hue={p.hue}><i></i><b>{p.name}</b></span>
    {/each}
    <span data-slot="live-cursors-you" aria-hidden="true"><b>{view.you}</b></span>
  </div>
</div>
