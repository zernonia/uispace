import { Component, signal } from "@angular/core"
import {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperViewport,
} from "@ui-sdk/angular/image-cropper"

@Component({
  imports: [
    ImageCropper,
    ImageCropperFlip,
    ImageCropperGrid,
    ImageCropperHandle,
    ImageCropperImage,
    ImageCropperSelection,
    ImageCropperViewport,
  ],
  template: `
    <div data-slot="stack">
      <div data-slot="controls">
        @for (ratio of ratios; track ratio.label) {
          <button
            type="button"
            [attr.aria-pressed]="aspectRatio() === ratio.value"
            (click)="aspectRatio.set(ratio.value)"
          >
            {{ ratio.label }}
          </button>
        }
      </div>
      <div
        uiImageCropper
        aria-label="Photo"
        [src]="photo"
        [aspectRatio]="aspectRatio()"
        [minWidth]="64"
        [minHeight]="64"
      >
        <div *uiImageCropperViewport>
          <img uiImageCropperImage alt="Mount Fuji at sunset" />
          <div uiImageCropperSelection>
            <div uiImageCropperGrid></div>
          </div>
          @for (position of handles; track position) {
            <div uiImageCropperHandle [position]="position"></div>
          }
        </div>
        <div data-slot="row">
          <button uiImageCropperFlip>Flip</button>
          <button uiImageCropperFlip direction="vertical">
            Flip Vertically
          </button>
        </div>
      </div>
    </div>
  `,
})
class Example {
  readonly photo = "/demo/fuji.jpg"

  readonly ratios = [
    { label: "Free", value: undefined },
    { label: "Square", value: 1 },
    { label: "Wide", value: 16 / 9 },
  ]

  readonly handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const

  readonly aspectRatio = signal<number | undefined>(undefined)
}

export { Example }
