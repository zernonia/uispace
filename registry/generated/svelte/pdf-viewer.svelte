<script lang="ts">
  // Generated from registry/pdf-viewer/pdf-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
  // Read a PDF in the page: thumbnails, zoom, search with every find marked, and text you can select. Draws only the pages near you.
  import { onMount, untrack } from 'svelte'
  import { createPdfViewer } from '@uispace/core/pdf-viewer'

  let { src, name, page, height, thumbnails, worker, onpagechange, onopened, class: className }: {
    src: string | Uint8Array | ArrayBuffer
    name?: string
    page?: number
    height?: number
    thumbnails?: boolean
    worker?: string
    onpagechange?: (event: { page: number; pages: number }) => void
    onopened?: (event: { pages: number; title: string }) => void
    class?: string
  } = $props()

  const controller = createPdfViewer({
    src: untrack(() => src),
    name: untrack(() => name),
    page: untrack(() => page),
    height: untrack(() => height),
    thumbnails: untrack(() => thumbnails),
    worker: untrack(() => worker),
    onPageChange: (event) => onpagechange?.(event),
    onLoad: (event) => onopened?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSrc(src))
  $effect(() => controller.setName(name))
  $effect(() => controller.setPage(page))
  $effect(() => controller.setHeight(height))
  $effect(() => controller.setThumbnails(thumbnails))
  $effect(() => controller.setWorker(worker))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pdf-viewer', controller: controller, agent: {'actions':{'goTo':'Go to a page: pass its number.','turn':'Go on or back by a number of pages.','find':'Find words in the whole document.','next':'Go to the next find; -1 for the one before.','zoom':'Closer or further: pass 1 or -1.','fitWidth':'Make the page as wide as the frame.','download':'Save the document.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="pdf-viewer" role="group" data-us="" bind:this={root} aria-label={view.label} data-status={view.status} class={className} style:--height={view.height}>
  <div data-slot="pdf-viewer-bar">
    <button type="button" data-slot="pdf-viewer-tool" aria-label="Thumbnails" aria-pressed={view.side ? 'true' : 'false'} onclick={() => controller.toggleThumbnails()}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3.500 2.500h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z"></path>
        <path d="M6 2.500v11"></path>
      </svg>
    </button>
    <b data-slot="pdf-viewer-name">{view.label}</b>
    <span data-slot="pdf-viewer-pager">
      <button type="button" data-slot="pdf-viewer-tool" aria-label="Previous page" disabled={view.first} onclick={() => controller.turn(-1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 9.500 3.500-3.500 3.500 3.500"></path></svg>
      </button>
      <input data-slot="pdf-viewer-number" type="text" inputmode="numeric" aria-label="Page" autocomplete="off" />
      <span data-slot="pdf-viewer-total">of {view.total}</span>
      <button type="button" data-slot="pdf-viewer-tool" aria-label="Next page" disabled={view.last} onclick={() => controller.turn(1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 6.500 3.500 3.500 3.500-3.500"></path></svg>
      </button>
    </span>
    <span data-slot="pdf-viewer-zoom">
      <button type="button" data-slot="pdf-viewer-tool" aria-label="Further away" disabled={!view.canOut} onclick={() => controller.zoom(-1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path></svg>
      </button>
      <button type="button" data-slot="pdf-viewer-percent" aria-label="Fit the width" data-on={view.fitted ? '' : undefined} onclick={() => controller.fitWidth()}>{view.percent}</button>
      <button type="button" data-slot="pdf-viewer-tool" aria-label="Closer" disabled={!view.canIn} onclick={() => controller.zoom(1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path><path d="M8 3.500v9"></path></svg>
      </button>
    </span>
    <button type="button" data-slot="pdf-viewer-tool" aria-label="Search" aria-pressed={view.finding ? 'true' : 'false'} onclick={() => controller.toggleSearch()}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M7 2.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9Z"></path>
        <path d="m10.300 10.300 3.200 3.200"></path>
      </svg>
    </button>
    <button type="button" data-slot="pdf-viewer-tool" aria-label="Download" onclick={() => controller.download()}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 2.500v8"></path>
        <path d="M4.500 7 8 10.500 11.500 7"></path>
        <path d="M3 13.500h10"></path>
      </svg>
    </button>
  </div>
  <div data-slot="pdf-viewer-body">
    {#if view.side}
      <nav data-slot="pdf-viewer-thumbs" aria-label="Pages">
        {#each view.thumbs as t (t.id)}
          <button type="button" data-slot="pdf-viewer-thumb" data-n={t.n} aria-label={t.label} aria-current={t.on ? 'page' : undefined} onclick={() => controller.goTo(t.n)} style:--ratio={t.ratio}>
            <canvas aria-hidden="true"></canvas>
            <span aria-hidden="true">{t.n}</span>
            {#if t.found}
              <i aria-hidden="true">{t.found}</i>
            {/if}
          </button>
        {/each}
      </nav>
    {/if}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div data-slot="pdf-viewer-view" tabindex="0" role="region" aria-label="Document">
      {#each view.pages as p (p.id)}
        <div data-slot="pdf-viewer-page" role="group" data-n={p.n} aria-label={p.label} style:--w={p.w} style:--h={p.h}>
          <canvas aria-hidden="true"></canvas>
          <div data-slot="pdf-viewer-marks" aria-hidden="true"></div>
          <div data-slot="pdf-viewer-text"></div>
        </div>
      {/each}
      {#if view.status !== 'ready'}
        <p data-slot="pdf-viewer-wait" role="status">{view.message}</p>
      {/if}
    </div>
    {#if view.finding}
      <div data-slot="pdf-viewer-search" role="search">
        <input data-slot="pdf-viewer-find" type="text" aria-label="Find in the document" placeholder="Find in the document" autocomplete="off" />
        <span data-slot="pdf-viewer-found" role="status">{view.found}</span>
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Previous find" disabled={!view.hasHits} onclick={() => controller.next(-1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 9.500 3.500-3.500 3.500 3.500"></path></svg>
        </button>
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Next find" disabled={!view.hasHits} onclick={() => controller.next(1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 6.500 3.500 3.500 3.500-3.500"></path></svg>
        </button>
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Close the search" onclick={() => controller.toggleSearch()}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8"></path><path d="m12 4-8 8"></path></svg>
        </button>
      </div>
    {/if}
  </div>
</section>
