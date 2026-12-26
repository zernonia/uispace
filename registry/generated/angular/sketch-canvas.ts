// Generated from registry/sketch-canvas/sketch-canvas.spec.mjs: edit the spec, then run `pnpm generate`.
// Freehand drawing after react-sketch-canvas: pen, highlighter and eraser, colours and sizes, smoothed strokes that follow pen pressure, undo and redo, clear, and download as PNG.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSketchCanvas, type SketchStroke } from '@uispace/core/sketch-canvas'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-sketch-canvas',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="sketch-canvas" data-us [attr.data-tool]="state().tool" [attr.class]="hostClass()">
      <div data-slot="sketch-canvas-toolbar" role="toolbar" aria-label="Drawing tools">
        <div data-slot="sketch-canvas-group" role="group" aria-label="Tool">
          <button type="button" data-slot="sketch-canvas-button" aria-label="Pen (P)" title="Pen (P)" [attr.aria-pressed]="state().tool === 'pen' ? 'true' : 'false'" (click)="controller.setTool('pen')">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
              <path d="M12 20h9"></path>
              <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Highlighter (H)" title="Highlighter (H)" [attr.aria-pressed]="state().tool === 'highlighter' ? 'true' : 'false'" (click)="controller.setTool('highlighter')">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
              <path d="m9 11-6 6v3h9l3-3"></path>
              <path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Eraser (E)" title="Eraser (E)" [attr.aria-pressed]="state().tool === 'eraser' ? 'true' : 'false'" (click)="controller.setTool('eraser')">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
              <path d="m7 21-4.3-4.3a1 1 0 0 1 0-1.4l10-10a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L11 21"></path>
              <path d="M22 21H7"></path>
              <path d="m5 11 9 9"></path>
            </svg>
          </button>
        </div>
        <div uiRadioGroup [value]="state().colorPick" data-part="sketch-canvas-group" aria-label="Colour" (valueChange)="controller.setColor($any($event))">
          @for (c of state().colors; track c.id) {
            <button uiRadio [value]="c.value" data-part="sketch-canvas-swatch" [attr.aria-label]="c.label" [style.--c]="c.value"></button>
          }
        </div>
        <div uiRadioGroup [value]="state().sizePick" data-part="sketch-canvas-group" aria-label="Size" (valueChange)="controller.setSize($any($event))">
          @for (z of state().sizes; track z.id) {
            <button uiRadio [value]="z.id" data-part="sketch-canvas-size" [attr.aria-label]="z.label" [style.--dot]="z.dot" [style.--c]="state().color"></button>
          }
        </div>
        <div data-slot="sketch-canvas-group">
          <button type="button" data-slot="sketch-canvas-button" aria-label="Undo" title="Undo" [disabled]="!state().canUndo" (click)="controller.undo()">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
              <path d="M9 14 4 9l5-5"></path>
              <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Redo" title="Redo" [disabled]="!state().canRedo" (click)="controller.redo()">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
              <path d="m15 14 5-5-5-5"></path>
              <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Clear" title="Clear" [disabled]="state().empty" (click)="controller.clear()">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
              <path d="M3 6h18"></path>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
          <button type="button" data-slot="sketch-canvas-button" aria-label="Download PNG" title="Download PNG" [disabled]="state().empty" (click)="controller.download()">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
              <path d="M12 15V3"></path>
              <path d="m7 10 5 5 5-5"></path>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            </svg>
          </button>
        </div>
      </div>
      <div data-slot="sketch-canvas-surface" tabindex="0" role="application" aria-roledescription="drawing canvas" [attr.aria-label]="state().summary">
        <svg data-slot="sketch-canvas-svg" aria-hidden="true">
          @for (s of state().strokes; track s.id) {
            <path data-slot="sketch-canvas-stroke" [attr.d]="s.d" [attr.data-tool]="s.tool" [attr.data-fading]="s.fading ? '' : undefined" [attr.stroke-width]="s.width" [style.--c]="s.color"></path>
          }
          @if (state().live) {
            <path data-slot="sketch-canvas-stroke" data-live [attr.d]="state().live?.d ?? ''" [attr.data-tool]="state().live?.tool ?? 'pen'" [attr.stroke-width]="state().live?.width ?? '2'" [style.--c]="state().live?.color ?? ''"></path>
          }
        </svg>
        @if (state().empty) {
          <p data-slot="sketch-canvas-hint" aria-hidden="true">{{ 'Draw anywhere' }}</p>
        }
        @if (state().cursor) {
          <span data-slot="sketch-canvas-cursor" aria-hidden="true" [style.--x]="state().cursor?.x ?? '0px'" [style.--y]="state().cursor?.y ?? '0px'" [style.--size]="state().cursor?.size ?? '4px'" [style.--c]="state().color"></span>
        }
      </div>
    </figure>
  `,
})
export class SketchCanvas {
  readonly strokes = input<SketchStroke[]>()
  readonly colors = input<string[]>()
  readonly sizes = input<number[]>()
  readonly background = input<string>()
  readonly change = output<{ strokes: SketchStroke[] }>()
  /** The class on <us-sketch-canvas>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSketchCanvas({
    strokes: undefined,
    colors: undefined,
    sizes: undefined,
    background: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setStrokes(this.strokes()))
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSizes(this.sizes()))
    effect(() => this.controller.setBackground(this.background()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="sketch-canvas"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sketch-canvas', controller: this.controller, agent: {'actions':{'undo':'Take back the last stroke.','redo':'Put back a stroke that was taken back.','clear':'Clear the sketch.','toPng':'Read the sketch as a PNG data URL.','download':'Download the sketch as a PNG.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
