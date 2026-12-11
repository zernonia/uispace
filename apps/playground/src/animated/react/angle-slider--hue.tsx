/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AngleSlider } from '@registry/react/angle-slider'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <AngleSlider value={200} step={5} onValueChange={(e) => log(`${e.value}°`)} />
  )
}
