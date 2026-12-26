'use client'
// Generated from registry/sketch-canvas/sketch-canvas.spec.mjs: edit the spec, then run `pnpm generate`.
// Freehand drawing after react-sketch-canvas: pen, highlighter and eraser, colours and sizes, smoothed strokes that follow pen pressure, undo and redo, clear, and download as PNG.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSketchCanvas, type SketchStroke } from '@uispace/core/sketch-canvas'

import { Radio, RadioGroup } from '@ui-sdk/react/radio'

export interface SketchCanvasProps {
  strokes?: SketchStroke[]
  colors?: string[]
  sizes?: number[]
  background?: string
  onChange?: (event: { strokes: SketchStroke[] }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SketchCanvas(props: SketchCanvasProps) {
  const [controller] = useState(() => createSketchCanvas({ strokes: props.strokes, colors: props.colors, sizes: props.sizes, background: props.background }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setStrokes(props.strokes), [controller, props.strokes])
  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSizes(props.sizes), [controller, props.sizes])
  useEffect(() => controller.setBackground(props.background), [controller, props.background])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sketch-canvas', controller: controller, agent: {'actions':{'undo':'Take back the last stroke.','redo':'Put back a stroke that was taken back.','clear':'Clear the sketch.','toPng':'Read the sketch as a PNG data URL.','download':'Download the sketch as a PNG.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="sketch-canvas" data-us="" ref={root} data-tool={state.tool} className={props.className}>
      <div data-slot="sketch-canvas-toolbar" role="toolbar" aria-label="Drawing tools">
        <div data-slot="sketch-canvas-group" role="group" aria-label="Tool">
          <button type="button" data-slot="sketch-canvas-button" aria-label="Pen (P)" title="Pen (P)" aria-pressed={state.tool === 'pen' ? 'true' : 'false'} onClick={() => controller.setTool('pen')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M12 20h9"></path>
              <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Highlighter (H)" title="Highlighter (H)" aria-pressed={state.tool === 'highlighter' ? 'true' : 'false'} onClick={() => controller.setTool('highlighter')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="m9 11-6 6v3h9l3-3"></path>
              <path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Eraser (E)" title="Eraser (E)" aria-pressed={state.tool === 'eraser' ? 'true' : 'false'} onClick={() => controller.setTool('eraser')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="m7 21-4.3-4.3a1 1 0 0 1 0-1.4l10-10a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L11 21"></path>
              <path d="M22 21H7"></path>
              <path d="m5 11 9 9"></path>
            </svg>
          </button>
        </div>
        <RadioGroup data-part="sketch-canvas-group" aria-label="Colour" value={state.colorPick} onValueChange={($value: any) => controller.setColor($value)}>
          {state.colors.map((c) => (
            <Radio key={c.id} data-part="sketch-canvas-swatch" aria-label={c.label} style={{ '--c': c.value } as CSSProperties} value={c.value}></Radio>
          ))}
        </RadioGroup>
        <RadioGroup data-part="sketch-canvas-group" aria-label="Size" value={state.sizePick} onValueChange={($value: any) => controller.setSize($value)}>
          {state.sizes.map((z) => (
            <Radio key={z.id} data-part="sketch-canvas-size" aria-label={z.label} style={{ '--dot': z.dot, '--c': state.color } as CSSProperties} value={z.id}></Radio>
          ))}
        </RadioGroup>
        <div data-slot="sketch-canvas-group">
          <button type="button" data-slot="sketch-canvas-button" aria-label="Undo" title="Undo" disabled={!state.canUndo} onClick={() => controller.undo()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M9 14 4 9l5-5"></path>
              <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Redo" title="Redo" disabled={!state.canRedo} onClick={() => controller.redo()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="m15 14 5-5-5-5"></path>
              <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Clear" title="Clear" disabled={state.empty} onClick={() => controller.clear()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M3 6h18"></path>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Download PNG" title="Download PNG" disabled={state.empty} onClick={() => controller.download()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M12 15V3"></path>
              <path d="m7 10 5 5 5-5"></path>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            </svg>
          </button>
        </div>
      </div>
      <div data-slot="sketch-canvas-surface" tabIndex={0} role="application" aria-roledescription="drawing canvas" aria-label={state.summary}>
        <svg data-slot="sketch-canvas-svg" aria-hidden="true">
          {state.strokes.map((s) => (
            <path key={s.id} data-slot="sketch-canvas-stroke" d={s.d} data-tool={s.tool} data-fading={s.fading ? '' : undefined} strokeWidth={s.width} style={{ '--c': s.color } as CSSProperties}></path>
          ))}
          {state.live ? (
            <path data-slot="sketch-canvas-stroke" data-live="" d={state.live?.d ?? ''} data-tool={state.live?.tool ?? 'pen'} strokeWidth={state.live?.width ?? '2'} style={{ '--c': state.live?.color ?? '' } as CSSProperties}></path>
          ) : null}
        </svg>
        {state.empty ? (
          <p data-slot="sketch-canvas-hint" aria-hidden="true">{'Draw anywhere'}</p>
        ) : null}
        {state.cursor ? (
          <span data-slot="sketch-canvas-cursor" aria-hidden="true" style={{ '--x': state.cursor?.x ?? '0px', '--y': state.cursor?.y ?? '0px', '--size': state.cursor?.size ?? '4px', '--c': state.color } as CSSProperties}></span>
        ) : null}
      </div>
    </figure>
  )
}
