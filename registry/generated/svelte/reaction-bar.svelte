<script lang="ts">
  // Generated from registry/reaction-bar/reaction-bar.spec.mjs: edit the spec, then run `pnpm generate`.
  // Emoji reactions: pills with counts that pop when you add yours, and a picker that springs open to add a new one.
  import { onMount, untrack } from 'svelte'
  import { createReactionBar, type Reaction } from '@uispace/core/reaction-bar'

  import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/svelte/popover'

  let { reactions, palette, onreact, class: className }: {
    reactions: Reaction[]
    palette?: { emoji: string; label: string }[]
    onreact?: (event: { emoji: string; on: boolean }) => void
    class?: string
  } = $props()

  const controller = createReactionBar({
    reactions: untrack(() => reactions),
    palette: untrack(() => palette),
    onReact: (event) => onreact?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setReactions(reactions))
  $effect(() => controller.setPalette(palette))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'reaction-bar', controller: controller, agent: {'actions':{'toggle':'Add your reaction, or take it back: pass the emoji.','pick':'Add a new reaction: pass the emoji and its name.','picker':'Open the emoji picker, or close it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="reaction-bar" role="group" aria-label="Reactions" data-us="" bind:this={root} class={className}>
  {#each view.pills as r (r.emoji)}
    <button type="button" data-slot="reaction-bar-pill" aria-pressed={r.on ? 'true' : 'false'} aria-label={r.aria} data-bump={r.bump ? '' : undefined} onclick={() => controller.toggle(r.emoji)}>
      <span aria-hidden="true">{r.emoji}</span>
      <b aria-hidden="true">{r.count}</b>
    </button>
  {/each}
  <span data-slot="reaction-bar-add">
    <Popover open={view.open} onOpenChange={($value: any) => controller.picker($value)}>
      <PopoverTrigger data-part="reaction-bar-more" aria-label="Add a reaction">+</PopoverTrigger>
      <PopoverContent data-part="reaction-bar-picker" aria-label="Pick a reaction" data-us="" side="top" align="start">
        {#each view.palette as x (x.emoji)}
          <button type="button" aria-label={x.label} onclick={() => controller.pick(x.emoji, x.label)} style:--i={x.i}><span aria-hidden="true">{x.emoji}</span></button>
        {/each}
      </PopoverContent>
    </Popover>
  </span>
</div>
