<script lang="ts">
  // Generated from registry/sketch-canvas/sketch-canvas.spec.mjs: edit the spec, then run `pnpm generate`.
  // Freehand drawing after react-sketch-canvas: pen, highlighter and eraser, colours and sizes, smoothed strokes that follow pen pressure, undo and redo, clear, and download as PNG.
  import { onMount, untrack } from 'svelte'
  import { createSketchCanvas, type SketchStroke } from '@uispace/core/sketch-canvas'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { strokes, colors, sizes, background, onchange, class: className }: {
    strokes?: SketchStroke[]
    colors?: string[]
    sizes?: number[]
    background?: string
    onchange?: (event: { strokes: SketchStroke[] }) => void
    class?: string
  } = $props()

  const controller = createSketchCanvas({
    strokes: untrack(() => strokes),
    colors: untrack(() => colors),
    sizes: untrack(() => sizes),
    background: untrack(() => background),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setStrokes(strokes))
  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSizes(sizes))
  $effect(() => controller.setBackground(background))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sketch-canvas', controller: controller, agent: {'actions':{'undo':'Take back the last stroke.','redo':'Put back a stroke that was taken back.','clear':'Clear the sketch.','toPng':'Read the sketch as a PNG data URL.','download':'Download the sketch as a PNG.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="sketch-canvas" data-us="" bind:this={root} data-tool={view.tool} class={className}>
  <div data-slot="sketch-canvas-toolbar" role="toolbar" aria-label="Drawing tools">
    <div data-slot="sketch-canvas-group" role="group" aria-label="Tool">
      <button type="button" data-slot="sketch-canvas-button" aria-label="Pen (P)" title="Pen (P)" aria-pressed={view.tool === 'pen' ? 'true' : 'false'} onclick={() => controller.setTool('pen')}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M12 20h9"></path>
          <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
        </svg>
      </button>
      <button type="button" data-slot="sketch-canvas-button" aria-label="Highlighter (H)" title="Highlighter (H)" aria-pressed={view.tool === 'highlighter' ? 'true' : 'false'} onclick={() => controller.setTool('highlighter')}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="m9 11-6 6v3h9l3-3"></path>
          <path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"></path>
        </svg>
      </button>
      <button type="button" data-slot="sketch-canvas-button" aria-label="Eraser (E)" title="Eraser (E)" aria-pressed={view.tool === 'eraser' ? 'true' : 'false'} onclick={() => controller.setTool('eraser')}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="m7 21-4.3-4.3a1 1 0 0 1 0-1.4l10-10a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L11 21"></path>
          <path d="M22 21H7"></path>
          <path d="m5 11 9 9"></path>
        </svg>
      </button>
    </div>
    <RadioGroup data-part="sketch-canvas-group" aria-label="Colour" value={view.colorPick} onValueChange={($value: any) => controller.setColor($value)}>
      {#each view.colors as c (c.id)}
        <Radio data-part="sketch-canvas-swatch" aria-label={c.label} style={`--c: ${c.value}`} value={c.value}></Radio>
      {/each}
    </RadioGroup>
    <RadioGroup data-part="sketch-canvas-group" aria-label="Size" value={view.sizePick} onValueChange={($value: any) => controller.setSize($value)}>
      {#each view.sizes as z (z.id)}
        <Radio data-part="sketch-canvas-size" aria-label={z.label} style={`--dot: ${z.dot}; --c: ${view.color}`} value={z.id}></Radio>
      {/each}
    </RadioGroup>
    <div data-slot="sketch-canvas-group">
      <button type="button" data-slot="sketch-canvas-button" aria-label="Undo" title="Undo" disabled={!view.canUndo} onclick={() => controller.undo()}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M9 14 4 9l5-5"></path>
          <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path>
        </svg>
      </button>
      <button type="button" data-slot="sketch-canvas-button" aria-label="Redo" title="Redo" disabled={!view.canRedo} onclick={() => controller.redo()}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="m15 14 5-5-5-5"></path>
          <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"></path>
        </svg>
      </button>
      <button type="button" data-slot="sketch-canvas-button" aria-label="Clear" title="Clear" disabled={view.empty} onclick={() => controller.clear()}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M3 6h18"></path>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
      <button type="button" data-slot="sketch-canvas-button" aria-label="Download PNG" title="Download PNG" disabled={view.empty} onclick={() => controller.download()}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M12 15V3"></path>
          <path d="m7 10 5 5 5-5"></path>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        </svg>
      </button>
    </div>
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="sketch-canvas-surface" tabindex="0" role="application" aria-roledescription="drawing canvas" aria-label={view.summary}>
    <svg data-slot="sketch-canvas-svg" aria-hidden="true">
      {#each view.strokes as s (s.id)}
        <path data-slot="sketch-canvas-stroke" d={s.d} data-tool={s.tool} data-fading={s.fading ? '' : undefined} stroke-width={s.width} style:--c={s.color}></path>
      {/each}
      {#if view.live}
        <path data-slot="sketch-canvas-stroke" data-live="" d={view.live?.d ?? ''} data-tool={view.live?.tool ?? 'pen'} stroke-width={view.live?.width ?? '2'} style:--c={view.live?.color ?? ''}></path>
      {/if}
    </svg>
    {#if view.empty}
      <p data-slot="sketch-canvas-hint" aria-hidden="true">{'Draw anywhere'}</p>
    {/if}
    {#if view.cursor}
      <span data-slot="sketch-canvas-cursor" aria-hidden="true" style:--x={view.cursor?.x ?? '0px'} style:--y={view.cursor?.y ?? '0px'} style:--size={view.cursor?.size ?? '4px'} style:--c={view.color}></span>
    {/if}
  </div>
</figure>
