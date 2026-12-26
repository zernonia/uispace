// Generated from registry/zoom-pan/zoom-pan.spec.mjs: edit the spec, then run `pnpm generate`.
// Pan and zoom anything, after react-zoom-pan-pinch: wheel, pinch and double-click to zoom, drag and fling to pan with a rubber-band edge, and a small zoom bar.
// Content: children of <us-zoom-pan>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createZoomPan } from '@uispace/core/zoom-pan'

@Component({
  selector: 'us-zoom-pan',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="zoom-pan" tabindex="0" role="group" aria-roledescription="zoomable view" aria-label="Drag to pan, wheel or pinch to zoom" data-us [attr.data-dragging]="state().dragging ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="zoom-pan-content" [style.--x]="state().x" [style.--y]="state().y" [style.--scale]="state().scale">
        <ng-content>

        </ng-content>
      </div>
      @if (state().controls) {
        <div data-slot="zoom-pan-controls" role="toolbar" aria-label="Zoom">
          <button type="button" data-slot="zoom-pan-button" aria-label="Zoom out" title="Zoom out" [disabled]="!state().canZoomOut" (click)="controller.zoomOut()">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M5 12h14"></path></svg>
          </button>
          <output data-slot="zoom-pan-percent" aria-live="polite">{{ state().percent }}</output>
          <button type="button" data-slot="zoom-pan-button" aria-label="Zoom in" title="Zoom in" [disabled]="!state().canZoomIn" (click)="controller.zoomIn()">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
          </button>
          <button type="button" data-slot="zoom-pan-button" aria-label="Reset" title="Reset" [disabled]="!state().zoomed" (click)="controller.reset()">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
              <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
              <path d="M21 3v5h-5"></path>
              <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
              <path d="M3 21v-5h5"></path>
            </svg>
          </button>
        </div>
      }
    </div>
  `,
})
export class ZoomPan {
  readonly minScale = input<number>()
  readonly maxScale = input<number>()
  readonly initialScale = input<number>()
  readonly step = input<number>()
  readonly controls = input<boolean>()
  readonly free = input<boolean>()
  readonly transform = output<{ x: number; y: number; scale: number }>()
  /** The class on <us-zoom-pan>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createZoomPan({
    minScale: undefined,
    maxScale: undefined,
    initialScale: undefined,
    step: undefined,
    controls: undefined,
    free: undefined,
    onTransform: (event) => this.transform.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setMinScale(this.minScale()))
    effect(() => this.controller.setMaxScale(this.maxScale()))
    effect(() => this.controller.setInitialScale(this.initialScale()))
    effect(() => this.controller.setStep(this.step()))
    effect(() => this.controller.setControls(this.controls()))
    effect(() => this.controller.setFree(this.free()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="zoom-pan"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'zoom-pan', controller: this.controller, agent: {'actions':{'zoomIn':'Zoom in.','zoomOut':'Zoom out.','reset':'Go back to the starting scale, centred.','zoomTo':'Zoom to a scale, like 2 for twice the size.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
