// Generated from registry/photo-cropper/photo-cropper.spec.mjs: edit the spec, then run `pnpm generate`.
// Crop an image after react-easy-crop: drag the image under a fixed frame, zoom with the wheel, a pinch or the slider, turn it in quarter turns, pick an aspect, and get the crop in pixels.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPhotoCropper, type CropArea, type CropAspect } from '@uispace/core/photo-cropper'

@Component({
  selector: 'us-photo-cropper',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="photo-cropper" data-us [attr.data-moving]="state().moving ? '' : undefined" [attr.data-round]="state().round ? '' : undefined" [attr.data-ready]="state().ready ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="photo-cropper-stage" tabindex="0" role="group" aria-roledescription="image cropper" aria-label="Drag to move the image, arrow keys to nudge it, + and − to zoom, R to rotate" [style.--fw]="state().frame.w" [style.--fh]="state().frame.h">
        <img data-slot="photo-cropper-image" decoding="async" draggable="false" [attr.src]="state().image" [attr.alt]="state().alt" [style.--w]="state().media.w" [style.--h]="state().media.h" [style.--x]="state().media.x" [style.--y]="state().media.y" [style.--zoom]="state().media.zoom" [style.--scale]="state().media.scale" [style.--rotate]="state().media.rotate" />
        <div data-slot="photo-cropper-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        @if (state().size) {
          <span data-slot="photo-cropper-size" aria-live="polite">{{ state().size }}</span>
        }
      </div>
      <div data-slot="photo-cropper-bar">
        @if (state().aspects.length) {
          <div data-slot="photo-cropper-aspects" role="radiogroup" aria-label="Aspect">
            @for (a of state().aspects; track a.id) {
              <button type="button" role="radio" data-slot="photo-cropper-aspect" [attr.aria-checked]="a.on ? 'true' : 'false'" (click)="controller.setAspect(a.value)">{{ a.label }}</button>
            }
          </div>
        }
        <label data-slot="photo-cropper-zoom-field">
          <span>{{ 'Zoom' }}</span>
          <input type="range" data-slot="photo-cropper-zoom" step="0.01" aria-label="Zoom" [attr.min]="state().zoomMin" [attr.max]="state().zoomMax" />
          <output>{{ state().zoomText }}</output>
        </label>
        <button type="button" data-slot="photo-cropper-button" aria-label="Rotate left" title="Rotate left" (click)="controller.rotate(-90)">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
            <path d="M3 3v5h5"></path>
          </svg>
        </button>
        <button type="button" data-slot="photo-cropper-button" aria-label="Rotate right" title="Rotate right" (click)="controller.rotate(90)">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
            <path d="M21 12a9 9 0 1 1-3-6.7L21 8"></path>
            <path d="M21 3v5h-5"></path>
          </svg>
        </button>
        <button type="button" data-slot="photo-cropper-button" aria-label="Reset" title="Reset" (click)="controller.reset()">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
            <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
            <path d="M21 3v5h-5"></path>
            <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
            <path d="M3 21v-5h5"></path>
          </svg>
        </button>
      </div>
    </figure>
  `,
})
export class PhotoCropper {
  readonly image = input.required<string>()
  readonly alt = input<string>()
  readonly aspect = input<number>()
  readonly aspects = input<CropAspect[]>()
  readonly shape = input<'rect' | 'round'>()
  readonly maxZoom = input<number>()
  readonly cropChange = output<{ pixels: CropArea; percent: CropArea; zoom: number; rotation: number }>()
  /** The class on <us-photo-cropper>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPhotoCropper({
    image: undefined as unknown as string,
    alt: undefined,
    aspect: undefined,
    aspects: undefined,
    shape: undefined,
    maxZoom: undefined,
    onCropChange: (event) => this.cropChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setImage(this.image()))
    effect(() => this.controller.setAlt(this.alt()))
    effect(() => this.controller.setAspect(this.aspect()))
    effect(() => this.controller.setAspects(this.aspects()))
    effect(() => this.controller.setShape(this.shape()))
    effect(() => this.controller.setMaxZoom(this.maxZoom()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="photo-cropper"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'photo-cropper', controller: this.controller, agent: {'actions':{'rotate':'Turn the image a quarter turn; pass degrees in multiples of 90 for more, or -90 to turn back.','reset':'Go back to the whole image, unturned.','getCrop':'Read the crop as it is.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
