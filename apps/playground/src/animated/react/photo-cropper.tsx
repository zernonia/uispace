/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PhotoCropper } from '@registry/react/photo-cropper'
import { useLog } from '../../components/react/log'
import { cropAspects } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-canvas">
      <PhotoCropper image={'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1600&q=75'} alt={'Mount Fuji behind the Chureito pagoda'} aspect={4 / 3} aspects={cropAspects} onCropChange={(e) => log(`Crop ${e.pixels.width} × ${e.pixels.height} at ${e.pixels.x}, ${e.pixels.y}`)} />
    </div>
  )
}
