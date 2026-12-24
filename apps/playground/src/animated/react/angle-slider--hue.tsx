/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AngleSlider } from '@registry/react/angle-slider'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-ring">
      <span className="scene-who"><b>Wind direction</b><small>Blowing from the north-east</small></span>
      <AngleSlider value={200} step={5} onValueChange={(e) => log(`${e.value}°`)} />
    </div>
  )
}
