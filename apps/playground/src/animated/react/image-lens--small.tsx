/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ImageLens } from '@registry/react/image-lens'
import { useLog } from '../../components/react/log'
import { lensPhoto, lensLarge, lensMap, lensMapLarge } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ImageLens src={lensMap} large={lensMapLarge} alt={'City lights from orbit'} size={110} zoom={4} onZoomChange={(e) => log(`${e.zoom}× closer`)} />
  )
}
