// Generated from registry/sketch-canvas/sketch-canvas.spec.mjs: edit the spec, then run `pnpm generate`.
// Freehand drawing after react-sketch-canvas: pen, highlighter and eraser, colours and sizes, smoothed strokes that follow pen pressure, undo and redo, clear, and download as PNG.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSketchCanvas, type SketchStroke } from '@uispace/core/sketch-canvas'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface SketchCanvasProps {
  strokes?: SketchStroke[]
  colors?: string[]
  sizes?: number[]
  background?: string
  onChange?: (event: { strokes: SketchStroke[] }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SketchCanvas(props: SketchCanvasProps) {
  const controller = createSketchCanvas({
    strokes: props.strokes,
    colors: props.colors,
    sizes: props.sizes,
    background: props.background,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.strokes, (value) => controller.setStrokes(value))
  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.sizes, (value) => controller.setSizes(value))
  createEffect(() => props.background, (value) => controller.setBackground(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sketch-canvas', controller: controller, agent: {'actions':{'undo':'Take back the last stroke.','redo':'Put back a stroke that was taken back.','clear':'Clear the sketch.','toPng':'Read the sketch as a PNG data URL.','download':'Download the sketch as a PNG.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="sketch-canvas" data-us="" ref={root} data-tool={state().tool} class={props.class}>
      <div data-slot="sketch-canvas-toolbar" role="toolbar" aria-label="Drawing tools">
        <div data-slot="sketch-canvas-group" role="group" aria-label="Tool">
          <button type="button" data-slot="sketch-canvas-button" aria-label="Pen (P)" title="Pen (P)" aria-pressed={state().tool === 'pen' ? 'true' : 'false'} onClick={() => controller.setTool('pen')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M12 20h9"></path>
              <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Highlighter (H)" title="Highlighter (H)" aria-pressed={state().tool === 'highlighter' ? 'true' : 'false'} onClick={() => controller.setTool('highlighter')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="m9 11-6 6v3h9l3-3"></path>
              <path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Eraser (E)" title="Eraser (E)" aria-pressed={state().tool === 'eraser' ? 'true' : 'false'} onClick={() => controller.setTool('eraser')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="m7 21-4.3-4.3a1 1 0 0 1 0-1.4l10-10a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L11 21"></path>
              <path d="M22 21H7"></path>
              <path d="m5 11 9 9"></path>
            </svg>
          </button>
        </div>
        <RadioGroup data-part="sketch-canvas-group" aria-label="Colour" value={state().colorPick} onValueChange={($value: any) => controller.setColor($value)}>
          <For each={state().colors} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <Radio data-part="sketch-canvas-swatch" aria-label={c$().label} style={{ '--c': c$().value }} value={c$().value}></Radio>
            )}
          </For>
        </RadioGroup>
        <RadioGroup data-part="sketch-canvas-group" aria-label="Size" value={state().sizePick} onValueChange={($value: any) => controller.setSize($value)}>
          <For each={state().sizes} keyed={(z: any) => z.id}>
            {(z$: () => any) => (
              <Radio data-part="sketch-canvas-size" aria-label={z$().label} style={{ '--dot': z$().dot, '--c': state().color }} value={z$().id}></Radio>
            )}
          </For>
        </RadioGroup>
        <div data-slot="sketch-canvas-group">
          <button type="button" data-slot="sketch-canvas-button" aria-label="Undo" title="Undo" disabled={!state().canUndo} onClick={() => controller.undo()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M9 14 4 9l5-5"></path>
              <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Redo" title="Redo" disabled={!state().canRedo} onClick={() => controller.redo()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="m15 14 5-5-5-5"></path>
              <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Clear" title="Clear" disabled={state().empty} onClick={() => controller.clear()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M3 6h18"></path>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Download PNG" title="Download PNG" disabled={state().empty} onClick={() => controller.download()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M12 15V3"></path>
              <path d="m7 10 5 5 5-5"></path>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            </svg>
          </button>
        </div>
      </div>
      <div data-slot="sketch-canvas-surface" tabindex="0" role="application" aria-roledescription="drawing canvas" aria-label={state().summary}>
        <svg data-slot="sketch-canvas-svg" aria-hidden="true">
          <For each={state().strokes} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <path data-slot="sketch-canvas-stroke" d={s$().d} data-tool={s$().tool} data-fading={s$().fading ? '' : undefined} stroke-width={s$().width} style={{ '--c': s$().color }}></path>
            )}
          </For>
          <Show when={state().live}>
            <path data-slot="sketch-canvas-stroke" data-live="" d={state().live?.d ?? ''} data-tool={state().live?.tool ?? 'pen'} stroke-width={state().live?.width ?? '2'} style={{ '--c': state().live?.color ?? '' }}></path>
          </Show>
        </svg>
        <Show when={state().empty}>
          <p data-slot="sketch-canvas-hint" aria-hidden="true">{'Draw anywhere'}</p>
        </Show>
        <Show when={state().cursor}>
          <span data-slot="sketch-canvas-cursor" aria-hidden="true" style={{ '--x': state().cursor?.x ?? '0px', '--y': state().cursor?.y ?? '0px', '--size': state().cursor?.size ?? '4px', '--c': state().color }}></span>
        </Show>
      </div>
    </figure>
  )
}
