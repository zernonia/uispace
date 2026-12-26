<script lang="ts">
  // Generated from registry/cta-download/cta-download.spec.mjs: edit the spec, then run `pnpm generate`.
  // A download call to action: choose the platform and the button fills like a progress bar before saying the download started, beside a floating app icon.
  import { onMount, untrack } from 'svelte'
  import { createCtaDownload, type Platform } from '@uispace/core/blocks/cta-download'

  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'

  let { heading, subheading, app, version, platforms, ondownload, class: className }: {
    heading: string
    subheading?: string
    app?: string
    version?: string
    platforms: Platform[]
    ondownload?: (event: { platform: string }) => void
    class?: string
  } = $props()

  const controller = createCtaDownload({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    app: untrack(() => app),
    version: untrack(() => version),
    platforms: untrack(() => platforms),
    onDownload: (event) => ondownload?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setApp(app))
  $effect(() => controller.setVersion(version))
  $effect(() => controller.setPlatforms(platforms))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-download', controller: controller, agent: {'actions':{'choose':'Choose the platform: pass its id.','download':'Start the download for the chosen platform.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="cta-download" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="cta-download-panel">
    <div data-slot="cta-download-icon" aria-hidden="true"><b>{view.mark}</b></div>
    <div data-slot="cta-download-copy">
      <h2>{view.heading}</h2>
      <p>{view.subheading}</p>
      <SegmentedControl data-part="cta-download-platforms" aria-label="Platform" value={view.platformPick} onValueChange={($value: any) => controller.choose($value)}>
        <SegmentedControlIndicator></SegmentedControlIndicator>
        {#each view.platforms as x (x.id)}
          <SegmentedControlItem value={x.id}>{x.label}</SegmentedControlItem>
        {/each}
      </SegmentedControl>
      <button type="button" data-slot="cta-download-button" data-busy={view.busy ? '' : undefined} data-done={view.done ? '' : undefined} onclick={() => controller.download()}>
        <i aria-hidden="true"></i>
        <span aria-live="polite">{view.label}</span>
      </button>
      <small data-slot="cta-download-meta">
        {view.app}
        {#if view.version}
          <span> {view.version}</span>
        {/if}
        {#if view.detail}
          <span> · {view.detail}</span>
        {/if}
      </small>
    </div>
  </div>
</section>
