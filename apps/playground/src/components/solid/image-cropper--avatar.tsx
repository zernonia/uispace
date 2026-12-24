import { createSignal, onCleanup, Show } from "solid-js"
import { cropImage } from "@ui-sdk/solid/image"
import {
  ImageCropper,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
  type ImageCrop,
} from "@ui-sdk/solid/image-cropper"

const photo = "/demo/fuji.jpg"

function Example() {
  const [crop, setCrop] = createSignal<ImageCrop>()
  const [avatar, setAvatar] = createSignal<string>()

  async function save() {
    const current = crop()
    if (!current) {
      return
    }
    const file = await cropImage(photo, current, {
      width: 128,
      shape: "circle",
    })
    const previous = avatar()
    if (previous) {
      URL.revokeObjectURL(previous)
    }
    setAvatar(URL.createObjectURL(file))
  }

  onCleanup(() => {
    const current = avatar()
    if (current) {
      URL.revokeObjectURL(current)
    }
  })

  return (
    <ImageCropper
      aria-label="Profile photo"
      src={photo}
      mode="frame"
      aspectRatio={1}
      shape="circle"
      maxZoom={4}
      crop={crop()}
      onCropChange={setCrop}
    >
      <ImageCropperViewport>
        <ImageCropperImage alt="Mount Fuji at sunset" />
        <ImageCropperSelection />
      </ImageCropperViewport>
      <div data-slot="row">
        <ImageCropperZoom />
        <ImageCropperRotate>Rotate</ImageCropperRotate>
      </div>
      <div data-slot="row">
        <button type="button" onClick={save}>
          Save Avatar
        </button>
        <Show when={avatar()}>
          {(src) => (
            <img data-slot="image-cropper-avatar" src={src()} alt="Your new avatar" />
          )}
        </Show>
      </div>
    </ImageCropper>
  )
}

export { Example }
