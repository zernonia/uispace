<script lang="ts">
  // Generated from registry/settings-appearance/settings-appearance.spec.mjs: edit the spec, then run `pnpm generate`.
  // Appearance settings: light or dark, an accent from the blossom picker, and a preview that takes both.
  import { onMount, untrack } from 'svelte'
  import { createSettingsAppearance } from '@uispace/core/blocks/settings-appearance'
  import ThemeToggle from './theme-toggle.svelte'
  import BlossomPicker from './blossom-picker.svelte'

  let { heading, subheading, dark, selected, onchange, class: className }: {
    heading?: string
    subheading?: string
    dark?: boolean
    selected?: number
    onchange?: (event: { dark: boolean; accent: string }) => void
    class?: string
  } = $props()

  const controller = createSettingsAppearance({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    dark: untrack(() => dark),
    selected: untrack(() => selected),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setDark(dark))
  $effect(() => controller.setSelected(selected))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-appearance', controller: controller, agent: {'actions':{'mode':'Use dark (true) or light (false).','accent':'Set the accent colour: pass a hex like #3b82f6.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="settings-appearance" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="settings-appearance-grid">
    <article data-slot="block-panel" data-panel="theme">
      <header data-slot="block-panel-head"><h3>Theme</h3></header>
      <div data-slot="settings-appearance-mode">
        <ThemeToggle dark={view.dark} onchange={($event) => controller.mode($event.dark)} />
        <p><b>{view.mode}</b><small>{view.modeText}</small></p>
      </div>
      <div data-slot="settings-appearance-preview" data-dark={view.dark ? '' : undefined} style:--accent={view.accent}>
        <header><i></i><b>Weekly report</b><span>Share</span></header>
        <div aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <p>Sign-ups are up 12% on last week.</p>
      </div>
    </article>
    <article data-slot="block-panel" data-panel="accent">
      <header data-slot="block-panel-head"><h3>Accent</h3></header>
      <BlossomPicker selected={view.selected} onchange={($event) => controller.accent($event.hex)} />
    </article>
  </div>
</section>
