<script lang="ts">
  // Generated from registry/progress-ring/progress-ring.spec.mjs: edit the spec, then run `pnpm generate`.
  // A circular meter whose arc springs to the value while the number counts along.
  import { onMount, untrack } from 'svelte'
  import { createProgressRing } from '@uispace/core/progress-ring'

  let { value, max, class: className }: {
    value: number
    max?: number
    class?: string
  } = $props()

  const controller = createProgressRing({
    value: untrack(() => value),
    max: untrack(() => max),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setMax(max))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'progress-ring', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="progress-ring" role="progressbar" aria-label="Progress" aria-valuemin="0" data-us="" bind:this={root} aria-valuemax={view.max} aria-valuenow={view.value} class={className}><span data-slot="progress-ring-value">{view.label}</span></div>
