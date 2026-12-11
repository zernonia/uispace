// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { RatioSlider } from '@registry/solid/ratio-slider'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <RatioSlider value={45} disabled={true} onChange={(e) => log(`${e.left}% / ${e.right}%`)} />
  )
}
