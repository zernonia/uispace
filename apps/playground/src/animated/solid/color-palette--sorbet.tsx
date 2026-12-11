// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ColorPalette } from '@registry/solid/color-palette'
import { useLog } from '../../components/solid/log'
import { palette, paletteSorbet } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ColorPalette colors={paletteSorbet} heading={'Sorbet'} onCopy={(e) => log(`Copied ${e.value}`)} />
  )
}
