<script lang="ts">
  // Generated from registry/persona-group/persona-group.spec.mjs: edit the spec, then run `pnpm generate`.
  // A room of personas that pays attention: everyone looks at whoever is speaking, or at the one you point at.
  import { onMount, untrack } from 'svelte'
  import { createPersonaGroup, type PersonaPerson } from '@uispace/core/persona-group'

  let { people, speaking, label, onselect, class: className }: {
    people: PersonaPerson[]
    speaking?: string | null
    label?: string
    onselect?: (event: { person: PersonaPerson }) => void
    class?: string
  } = $props()

  const controller = createPersonaGroup({
    people: untrack(() => people),
    speaking: untrack(() => speaking),
    label: untrack(() => label),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setPeople(people))
  $effect(() => controller.setSpeaking(speaking))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'persona-group', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<ul data-slot="persona-group" data-us="" bind:this={root} aria-label={view.label} class={className}>
  {#each view.items as one (one.id)}
    <li>
      <button type="button" data-slot="persona-group-item" data-id={one.id} data-speaking={one.speaking ? '' : undefined} aria-label={one.says}>
        <span data-slot="persona-group-face">
          <img data-slot="persona-picture" alt="" draggable="false" src={one.src} />
        </span>
        <span data-slot="persona-group-name">{one.text}</span>
      </button>
    </li>
  {/each}
</ul>
