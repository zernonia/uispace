/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ColorStudio } from '@registry/react/color-studio'
import { useLog } from '../../components/react/log'
import { studioColors } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ColorStudio heading={'Colour studio'} subheading={'Bloom, shade, keep.'} colors={studioColors} onAdd={(e) => log(`Added ${e.value}`)} />
  )
}
