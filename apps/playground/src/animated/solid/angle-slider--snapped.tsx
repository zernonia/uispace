// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AngleSlider } from '@registry/solid/angle-slider'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>Rotate</b><small>Snaps every 15°</small></span>
      <AngleSlider value={90} step={15} onValueChange={(e) => log(`${e.value}°`)} />
    </div>
  )
}
