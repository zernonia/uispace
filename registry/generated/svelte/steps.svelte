<script lang="ts">
  // Generated from registry/steps/steps.spec.mjs: edit the spec, then run `pnpm generate`.
  // Numbered steps; the line fills toward the current one and finished steps pop a check.
  import { onMount, untrack } from 'svelte'
  import { createSteps, type Step } from '@uispace/core/steps'

  let { items, current, class: className }: {
    items: Step[]
    current?: number
    class?: string
  } = $props()

  const controller = createSteps({
    items: untrack(() => items),
    current: untrack(() => current),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setCurrent(current))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'steps', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<ol data-slot="steps" data-us="" bind:this={root} class={className}>
  <span data-slot="steps-line" aria-hidden="true"></span>
  {#each view.steps as step (step.id)}
    <li data-slot="steps-item" data-status={step.status} aria-current={step.status === 'current' ? 'step' : undefined}>
      <span data-slot="steps-dot">{step.number}</span>
      <span data-slot="steps-label">{step.label}</span>
    </li>
  {/each}
</ol>
