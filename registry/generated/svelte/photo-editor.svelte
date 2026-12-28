<script lang="ts">
  // Generated from registry/photo-editor/photo-editor.spec.mjs: edit the spec, then run `pnpm generate`.
  // Crop, straighten, filter, correct, draw on and hide parts of a photo, all in the browser. Every step can be undone, edits can be saved and opened again, and Done hands you a finished file.
  import { onMount, untrack } from 'svelte'
  import { createPhotoEditor, type PhotoEdits, type PhotoResult, type PhotoTab, type PhotoAspect, type PhotoWords } from '@uispace/core/photo-editor'
  import NumberScrubber from './number-scrubber.svelte'
  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'
  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'

  let { image, alt, edits, tabs, tab, aspects, colors, type, quality, maxSize, doneLabel, closable, round, words, onsave, ondismiss, onedit, class: className }: {
    image: string
    alt?: string
    edits?: PhotoEdits
    tabs?: PhotoTab[]
    tab?: PhotoTab
    aspects?: PhotoAspect[]
    colors?: string[]
    type?: 'image/jpeg' | 'image/png' | 'image/webp'
    quality?: number
    maxSize?: number
    doneLabel?: string
    closable?: boolean
    round?: boolean
    words?: Partial<PhotoWords>
    onsave?: (event: PhotoResult) => void
    ondismiss?: (event: { edits: PhotoEdits }) => void
    onedit?: (event: { edits: PhotoEdits }) => void
    class?: string
  } = $props()

  const controller = createPhotoEditor({
    image: untrack(() => image),
    alt: untrack(() => alt),
    edits: untrack(() => edits),
    tabs: untrack(() => tabs),
    tab: untrack(() => tab),
    aspects: untrack(() => aspects),
    colors: untrack(() => colors),
    type: untrack(() => type),
    quality: untrack(() => quality),
    maxSize: untrack(() => maxSize),
    doneLabel: untrack(() => doneLabel),
    closable: untrack(() => closable),
    round: untrack(() => round),
    words: untrack(() => words),
    onSave: (event) => onsave?.(event),
    onCancel: (event) => ondismiss?.(event),
    onEdit: (event) => onedit?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setImage(image))
  $effect(() => controller.setAlt(alt))
  $effect(() => controller.setEdits(edits))
  $effect(() => controller.setTabs(tabs))
  $effect(() => controller.setTab(tab))
  $effect(() => controller.setAspects(aspects))
  $effect(() => controller.setColors(colors))
  $effect(() => controller.setType(type))
  $effect(() => controller.setQuality(quality))
  $effect(() => controller.setMaxSize(maxSize))
  $effect(() => controller.setDoneLabel(doneLabel))
  $effect(() => controller.setClosable(closable))
  $effect(() => controller.setRound(round))
  $effect(() => controller.setWords(words))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-editor', controller: controller, agent: {'actions':{'show':'Open a set of tools: crop, filter, adjust or draw.','rotate':'A quarter turn to the left.','mirror':'Mirror it left to right.','tilt':'Straighten it: degrees from -45 to 45.','shape':'Crop to a shape: free, own, 1:1, 4:5, 3:2 or 16:9.','filter':'Choose a filter: none, vivid, gold, coast, chalk, plum, print, mono or ink.','choose':'Choose what adjust changes: brightness, contrast, colour, warmth, fade or vignette.','adjust':'Set the chosen correction, from -100 to 100.','undo':'One step back.','redo':'One step forward again.','reset':'Back to the photo as it was.','save':'Make the file.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="photo-editor" data-us="" bind:this={root} aria-label={view.words.editor} data-tab={view.tab} data-busy={view.busy ? '' : undefined} class={className}>
  <header data-slot="photo-editor-bar">
    <button type="button" data-slot="photo-editor-button" aria-label={view.words.undo} title={view.words.undo} disabled={!view.canUndo} onclick={() => controller.undo()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
        <path d="M9 14 4 9l5-5"></path>
        <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path>
      </svg>
    </button>
    <button type="button" data-slot="photo-editor-button" aria-label={view.words.redo} title={view.words.redo} disabled={!view.canRedo} onclick={() => controller.redo()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
        <path d="m15 14 5-5-5-5"></path>
        <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"></path>
      </svg>
    </button>
    <button type="button" data-slot="photo-editor-link" disabled={!view.changed} onclick={() => controller.reset()}>{view.words.reset}</button>
    <span data-slot="photo-editor-space"></span>
    {#if view.closable}
      <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onclick={() => controller.cancel()}>{view.words.cancel}</button>
    {/if}
    <button type="button" data-slot="button" data-variant="solid" data-size="sm" disabled={!view.ready || view.busy} onclick={() => controller.save()}>{view.done}</button>
  </header>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="photo-editor-stage" tabindex="0" role="group" aria-label={view.cropping ? view.words.cropStage : view.words.stage} data-tool={view.tab === 'draw' ? view.tool : undefined}>
    <canvas data-slot="photo-editor-canvas" role="img" aria-label={view.alt}></canvas>
    {#if !view.ready}
      <span data-slot="photo-editor-wait" role="status">{view.failed ? view.words.failed : view.words.opening}</span>
    {/if}
    {#if view.ready && view.cropping}
      <div data-slot="photo-editor-frame" data-round={view.round ? '' : undefined}>
        <i aria-hidden="true"></i>
        <button type="button" data-slot="photo-editor-grip" data-grip="nw" aria-label={view.words.topLeft}></button>
        <button type="button" data-slot="photo-editor-grip" data-grip="ne" aria-label={view.words.topRight}></button>
        <button type="button" data-slot="photo-editor-grip" data-grip="se" aria-label={view.words.bottomRight}></button>
        <button type="button" data-slot="photo-editor-grip" data-grip="sw" aria-label={view.words.bottomLeft}></button>
        <button type="button" data-slot="photo-editor-grip" data-grip="n" tabindex="-1" aria-label={view.words.top}></button>
        <button type="button" data-slot="photo-editor-grip" data-grip="e" tabindex="-1" aria-label={view.words.right}></button>
        <button type="button" data-slot="photo-editor-grip" data-grip="s" tabindex="-1" aria-label={view.words.bottom}></button>
        <button type="button" data-slot="photo-editor-grip" data-grip="w" tabindex="-1" aria-label={view.words.left}></button>
      </div>
    {/if}
    {#if view.hasPick}
      <div data-slot="photo-editor-pick" data-ends={view.ends ? '' : undefined}>
        {#if view.boxy}
          <button type="button" data-slot="photo-editor-grip" data-grip="size" tabindex="-1" aria-label={view.words.size}></button>
        {/if}
        {#if view.boxy}
          <button type="button" data-slot="photo-editor-grip" data-grip="turn" tabindex="-1" aria-label={view.words.rotate}></button>
        {/if}
      </div>
    {/if}
    {#if view.ends}
      <button type="button" data-slot="photo-editor-grip" data-grip="a" tabindex="-1" aria-label={view.words.arrowStart}></button>
    {/if}
    {#if view.ends}
      <button type="button" data-slot="photo-editor-grip" data-grip="z" tabindex="-1" aria-label={view.words.arrowEnd}></button>
    {/if}
  </div>
  <div data-slot="photo-editor-tools">
    {#if view.tab === 'crop'}
      <div data-slot="photo-editor-panel">
        <NumberScrubber unit="°" label={view.words.straighten} ruler={true} value={view.tilt} min={-45} max={45} step={1} onvaluechange={($event) => controller.tilt($event.value)} oncommit={() => controller.rest()} />
        <div data-slot="photo-editor-row">
          <button type="button" data-slot="photo-editor-button" aria-label={view.words.turn} title={view.words.turn} onclick={() => controller.rotate()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
              <path d="M3 3v5h5"></path>
            </svg>
          </button>
          <button type="button" data-slot="photo-editor-button" aria-label={view.words.mirror} title={view.words.mirror} onclick={() => controller.mirror()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M12 3v18"></path>
              <path d="M8 7 3 12l5 5Z"></path>
              <path d="m16 7 5 5-5 5Z"></path>
            </svg>
          </button>
          {#if !view.round}
            <RadioGroup data-part="photo-editor-shapes" data-variant="chips" aria-label={view.words.shape} value={view.aspect} onValueChange={($value: any) => controller.shape($value)}>
              {#each view.aspects as a (a.id)}
                <Radio value={a.id}>{a.label}</Radio>
              {/each}
            </RadioGroup>
          {/if}
        </div>
      </div>
    {/if}
    {#if view.tab === 'filter'}
      <div data-slot="photo-editor-panel">
        <RadioGroup data-part="photo-editor-filters" aria-label={view.words.filter} value={view.filter} onValueChange={($value: any) => controller.filter($value)}>
          {#each view.filters as f (f.id)}
            <Radio value={f.id}>
              <canvas width="112" height="112" aria-hidden="true" data-filter={f.id}></canvas>
              <span>{f.label}</span>
            </Radio>
          {/each}
        </RadioGroup>
      </div>
    {/if}
    {#if view.tab === 'adjust'}
      <div data-slot="photo-editor-panel">
        <NumberScrubber label={view.amountLabel} ruler={true} value={view.amount} min={-100} max={100} step={2} onvaluechange={($event) => controller.adjust($event.value)} oncommit={() => controller.rest()} />
        <RadioGroup data-part="photo-editor-kinds" data-variant="chips" aria-label={view.words.change} value={view.adjusting} onValueChange={($value: any) => controller.choose($value)}>
          {#each view.adjusts as a (a.id)}
            <Radio value={a.id}>
              {a.label}
              {#if a.on}
                <i data-slot="photo-editor-dot"></i>
              {/if}
            </Radio>
          {/each}
        </RadioGroup>
      </div>
    {/if}
    {#if view.tab === 'draw'}
      <div data-slot="photo-editor-panel">
        <RadioGroup data-part="photo-editor-pens" aria-label={view.words.tool} value={view.tool} onValueChange={($value: any) => controller.take($value)}>
          <Radio aria-label={view.words.move} title={view.words.move} value="move">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="m4 3 7.5 18 2.6-7.4L21.5 11Z"></path></svg>
          </Radio>
          <Radio aria-label={view.words.pen} title={view.words.pen} value="pen">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M12 20h9"></path>
              <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
            </svg>
          </Radio>
          <Radio aria-label={view.words.arrow} title={view.words.arrow} value="arrow">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 19 19 5"></path><path d="M9 5h10v10"></path></svg>
          </Radio>
          <Radio aria-label={view.words.box} title={view.words.box} value="box">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"></path>
            </svg>
          </Radio>
          <Radio aria-label={view.words.oval} title={view.words.oval} value="oval">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"></path></svg>
          </Radio>
          <Radio aria-label={view.words.text} title={view.words.text} value="text">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M5 7V5h14v2"></path>
              <path d="M12 5v14"></path>
              <path d="M9 19h6"></path>
            </svg>
          </Radio>
          <Radio aria-label={view.words.hide} title={view.words.hide} value="hide">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M4 4h16v16H4Z"></path>
              <path d="M4 12h16"></path>
              <path d="M12 4v16"></path>
              <path d="m4 8 4-4"></path>
              <path d="m12 20 8-8"></path>
            </svg>
          </Radio>
        </RadioGroup>
        <div data-slot="photo-editor-row">
          {#if view.isText}
            <input type="text" data-slot="photo-editor-words" autocomplete="off" aria-label={view.words.words} placeholder={view.words.words} />
          {/if}
          {#if view.canColor}
            <RadioGroup data-part="photo-editor-colors" data-variant="swatches" aria-label={view.words.color} value={view.color} onValueChange={($value: any) => controller.paint($value)}>
              {#each view.colors as c (c)}
                <Radio aria-label={c} style={`--swatch: ${c}`} value={c}></Radio>
              {/each}
            </RadioGroup>
          {/if}
          {#if !view.canColor && !view.hasPick}
            <small>{view.words.hideHint}</small>
          {/if}
          {#if view.canFill}
            <button type="button" data-slot="photo-editor-button" aria-label={view.words.fill} title={view.words.fill} aria-pressed={view.filled ? 'true' : 'false'} onclick={() => controller.fill()}>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M12 3 5 13a8 8 0 1 0 14 0Z"></path>
                <path d="M6 15h12"></path>
              </svg>
            </button>
          {/if}
          {#if view.hasPick}
            <button type="button" data-slot="photo-editor-button" aria-label={view.words.copy} title={view.words.copy} onclick={() => controller.copy()}>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M8 8h12v12H8z"></path>
                <path d="M16 8V4H4v12h4"></path>
              </svg>
            </button>
          {/if}
          {#if view.hasPick}
            <button type="button" data-slot="photo-editor-button" aria-label={view.words.remove} title={view.words.remove} onclick={() => controller.remove()}>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M3 6h18"></path>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          {/if}
        </div>
      </div>
    {/if}
  </div>
  {#if view.many}
    <SegmentedControl data-part="photo-editor-tabs" aria-label={view.words.tools} value={view.tab} onValueChange={($value: any) => controller.show($value)}>
      <SegmentedControlIndicator></SegmentedControlIndicator>
      {#each view.tabs as t (t.id)}
        <SegmentedControlItem value={t.id}>{t.label}</SegmentedControlItem>
      {/each}
    </SegmentedControl>
  {/if}
</section>
