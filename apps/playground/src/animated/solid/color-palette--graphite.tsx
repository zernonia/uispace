// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ColorPalette } from '@registry/solid/color-palette'
import { useLog } from '../../components/solid/log'
import { palette, paletteGraphite } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ColorPalette colors={paletteGraphite} heading={'Graphite'} onCopy={(e) => log(`Copied ${e.value}`)} />
  )
}
