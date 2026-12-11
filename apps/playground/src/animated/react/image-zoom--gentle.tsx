/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ImageZoom } from '@registry/react/image-zoom'
import { zoomImage } from '../items'

export function Example() {
  return (
    <ImageZoom src={zoomImage} alt={'Spices, baskets and dried flowers on a market stall'} zoom={1.5} />
  )
}
