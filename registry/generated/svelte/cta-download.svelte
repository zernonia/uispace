<script lang="ts">
  // Generated from registry/cta-download/cta-download.spec.mjs: edit the spec, then run `pnpm generate`.
  // A download call to action: choose the platform and the button fills like a progress bar before saying the download started, beside a floating app icon.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCtaDownload, type Platform } from '@uiverse/core/blocks/cta-download'

  let { heading, subheading, app, version, platforms, ondownload }: {
    heading: string
    subheading?: string
    app?: string
    version?: string
    platforms: Platform[]
    ondownload?: (event: { platform: string }) => void
  } = $props()

  const controller = createCtaDownload({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    app: untrack(() => app),
    version: untrack(() => version),
    platforms: untrack(() => platforms),
    onDownload: (event) => ondownload?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setApp(app))
  $effect(() => controller.setVersion(version))
  $effect(() => controller.setPlatforms(platforms))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="cta-download" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="cta-download-panel">
    <div data-slot="cta-download-icon" aria-hidden="true"><b>{state.mark}</b></div>
    <div data-slot="cta-download-copy">
      <h2>{state.heading}</h2>
      <p>{state.subheading}</p>
      <div data-slot="cta-download-platforms" role="radiogroup" aria-label="Platform">
        {#each state.platforms as x (x.id)}
          <button type="button" role="radio" aria-checked={x.on ? 'true' : 'false'} onclick={() => controller.choose(x.id)}>{x.label}</button>
        {/each}
      </div>
      <button type="button" data-slot="cta-download-button" data-busy={state.busy ? '' : undefined} data-done={state.done ? '' : undefined} onclick={() => controller.download()}>
        <i aria-hidden="true"></i>
        <span aria-live="polite">{state.label}</span>
      </button>
      <small data-slot="cta-download-meta">
        {state.app}
        {#if state.version}
          <span> {state.version}</span>
        {/if}
        {#if state.detail}
          <span> · {state.detail}</span>
        {/if}
      </small>
    </div>
  </div>
</section>
