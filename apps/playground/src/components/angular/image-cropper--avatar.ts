import { Component, DestroyRef, inject, signal } from "@angular/core"
import { cropImage } from "@ui-sdk/angular/image"
import {
  ImageCropper,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
  type ImageCrop,
} from "@ui-sdk/angular/image-cropper"

@Component({
  imports: [
    ImageCropper,
    ImageCropperImage,
    ImageCropperRotate,
    ImageCropperSelection,
    ImageCropperViewport,
    ImageCropperZoom,
  ],
  template: `
    <div
      uiImageCropper
      [(crop)]="crop"
      aria-label="Profile photo"
      [src]="photo"
      mode="frame"
      [aspectRatio]="1"
      shape="circle"
      [maxZoom]="4"
    >
      <div *uiImageCropperViewport>
        <img uiImageCropperImage alt="Mount Fuji at sunset" />
        <div uiImageCropperSelection></div>
      </div>
      <div data-slot="row">
        <input uiImageCropperZoom />
        <button uiImageCropperRotate>Rotate</button>
      </div>
      <div data-slot="row">
        <button type="button" (click)="save()">Save Avatar</button>
        @if (avatar()) {
          <img data-slot="image-cropper-avatar" [src]="avatar()" alt="Your new avatar" />
        }
      </div>
    </div>
  `,
})
class Example {
  readonly photo = "/demo/fuji.jpg"

  readonly crop = signal<ImageCrop | undefined>(undefined)

  readonly avatar = signal<string | undefined>(undefined)

  async save() {
    const crop = this.crop()
    if (!crop) {
      return
    }
    const file = await cropImage(this.photo, crop, {
      width: 128,
      shape: "circle",
    })
    const previous = this.avatar()
    if (previous) {
      URL.revokeObjectURL(previous)
    }
    this.avatar.set(URL.createObjectURL(file))
  }

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      const url = this.avatar()
      if (url) {
        URL.revokeObjectURL(url)
      }
    })
  }
}

export { Example }
