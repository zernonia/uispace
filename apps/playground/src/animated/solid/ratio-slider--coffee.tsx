// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { RatioSlider } from '@registry/solid/ratio-slider'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-coffee">
      <span class="scene-who"><b>☕ Your blend</b><small>Slide between a rich and a light roast</small></span>
      <RatioSlider value={30} leftLabel={'Espresso'} rightLabel={'Milk'} step={5} sound={true} onChange={(e) => log(`${e.left}% / ${e.right}%`)} />
    </div>
  )
}
