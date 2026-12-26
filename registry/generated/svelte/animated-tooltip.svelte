<script lang="ts">
  // Generated from registry/animated-tooltip/animated-tooltip.spec.mjs: edit the spec, then run `pnpm generate`.
  // A row of avatars; hovering one springs up a name card that swings with the pointer like it hangs from a thread.
  import { onMount, untrack } from 'svelte'
  import { createAnimatedTooltip, type TooltipPerson } from '@uispace/core/animated-tooltip'

  let { items, class: className }: {
    items: TooltipPerson[]
    class?: string
  } = $props()

  const controller = createAnimatedTooltip({
    items: untrack(() => items),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'animated-tooltip', controller: controller, agent: {'actions':{'focusItem':'Show the name card of one avatar: pass its id, or null to hide it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="animated-tooltip" data-us="" bind:this={root} class={className}>
  {#each view.items as person (person.id)}
    <button type="button" data-slot="animated-tooltip-item" data-id={person.id} onfocus={() => controller.focusItem(person.id)} onblur={() => controller.focusItem(null)} style:--person-color={person.color}>
      {#if person.image}
        <img data-slot="animated-tooltip-image" alt="" draggable="false" decoding="async" src={person.image} />
      {/if}
      <span aria-hidden="true">{person.initials}</span>
      <span data-slot="sr-only">{person.name + ', ' + person.role}</span>
      {#if view.hovered === person.id}
        <span data-slot="animated-tooltip-card" role="tooltip"><b>{person.name}</b><small>{person.role}</small></span>
      {/if}
    </button>
  {/each}
</div>
