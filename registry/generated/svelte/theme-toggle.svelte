<script lang="ts">
  // Generated from registry/theme-toggle/theme-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
  // A sun that turns into a moon: rays tuck in and a bite slides across.
  import { onMount, untrack } from 'svelte'
  import { createThemeToggle } from '@uispace/core/theme-toggle'

  let { dark, onchange }: {
    dark?: boolean
    onchange?: (event: { dark: boolean }) => void
  } = $props()

  const controller = createThemeToggle({
    dark: untrack(() => dark),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setDark(dark))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'theme-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between light and dark.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<button type="button" data-slot="theme-toggle" bind:this={root} aria-label={view.label} aria-pressed={view.dark ? 'true' : 'false'} onclick={() => controller.toggle()}>
  <span data-slot="theme-toggle-icon" aria-hidden="true"></span>
</button>
