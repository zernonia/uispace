<script lang="ts">
  // Generated from registry/app-launcher/app-launcher.spec.mjs: edit the spec, then run `pnpm generate`.
  // A desktop: apps in a dock open their window, and a radial menu holds quick actions.
  import { onMount, untrack } from 'svelte'
  import { createAppLauncher, type DockItem, type RadialItem } from '@uispace/core/blocks/app-launcher'
  import RadialMenu from './radial-menu.svelte'
  import Dock from './dock.svelte'

  let { heading, subheading, apps, actions, onopen, class: className }: {
    heading?: string
    subheading?: string
    apps: DockItem[]
    actions: RadialItem[]
    onopen?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createAppLauncher({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    apps: untrack(() => apps),
    actions: untrack(() => actions),
    onOpen: (event) => onopen?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setApps(apps))
  $effect(() => controller.setActions(actions))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'app-launcher', controller: controller, agent: {'actions':{'open':'Open an app window: pass the app id.','close':'Close the open window.','action':'Run a quick action from the radial menu: pass its label.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="app-launcher" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="app-launcher-desk">
    {#if view.open}
      <div data-slot="app-launcher-window" role="dialog" aria-label={view.title} style:--app={view.color}>
        <header>
          <button type="button" aria-label="Close" onclick={() => controller.close()}></button>
          <i></i>
          <i></i>
          <b>{view.title}</b>
        </header>
        <div>
          <span aria-hidden="true">{view.icon}</span>
          <p>{view.title} is open.</p>
        </div>
      </div>
    {/if}
    <div data-slot="app-launcher-menu">
      <RadialMenu items={view.actions} onselect={($event) => controller.action($event.item.label)} />
      <small aria-live="polite">{view.last}</small>
    </div>
    <Dock items={view.apps} onselect={($event) => controller.open($event.item.id)} />
  </div>
</section>
