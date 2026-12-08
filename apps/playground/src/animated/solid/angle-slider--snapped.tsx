// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AngleSlider } from '@registry/solid/angle-slider'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <AngleSlider value={90} step={15} onValueChange={(e) => log(`${e.value}°`)} />
  )
}
