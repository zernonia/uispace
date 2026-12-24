// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AngleSlider } from '@registry/solid/angle-slider'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>Hue</b><small>200° is a clear blue</small></span>
      <AngleSlider value={200} step={5} onValueChange={(e) => log(`${e.value}°`)} />
    </div>
  )
}
