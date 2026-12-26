<script lang="ts">
  // Generated from registry/shortcuts-panel/shortcuts-panel.spec.mjs: edit the spec, then run `pnpm generate`.
  // Keyboard shortcuts, searchable, with a macOS / Windows switch that rewrites the keys.
  import { onMount, untrack } from 'svelte'
  import { createShortcutsPanel, type ShortcutGroup } from '@uispace/core/blocks/shortcuts-panel'
  import Kbd from './kbd.svelte'
  import ToggleGroup from './toggle-group.svelte'
  import ShortcutList from './shortcut-list.svelte'

  let { heading, subheading, groups, platform, onplatformchange, class: className }: {
    heading?: string
    subheading?: string
    groups: ShortcutGroup[]
    platform?: 'mac' | 'windows'
    onplatformchange?: (event: { platform: string }) => void
    class?: string
  } = $props()

  const controller = createShortcutsPanel({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    groups: untrack(() => groups),
    platform: untrack(() => platform),
    onPlatformChange: (event) => onplatformchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setGroups(groups))
  $effect(() => controller.setPlatform(platform))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'shortcuts-panel', controller: controller, agent: {'actions':{'platform':'Show the keys for a platform: pass [\'mac\'] or [\'windows\'].'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="shortcuts-panel" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="shortcuts-panel-bar">
    <p>Open this anytime with <Kbd keys={view.hint} /></p>
    <ToggleGroup items={view.platforms} value={view.value} onvaluechange={($event) => controller.platform($event.value)} />
  </div>
  <ShortcutList placeholder="Search shortcuts" groups={view.groups} />
  <p data-slot="block-note">{view.count}</p>
</section>
