/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ImageLens } from '@registry/react/image-lens'
import { useLog } from '../../components/react/log'
import { lensPhoto, lensLarge } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ImageLens src={lensPhoto} large={lensLarge} alt={'A pair of red running shoes'} onZoomChange={(e) => log(`${e.zoom}× closer`)} />
  )
}
