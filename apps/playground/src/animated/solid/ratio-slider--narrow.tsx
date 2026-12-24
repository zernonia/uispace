// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { RatioSlider } from '@registry/solid/ratio-slider'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-coffee scene-funds">
      <span class="scene-who"><b>Your portfolio</b><small>How it is split today</small></span>
      <RatioSlider value={92} leftLabel={'Stocks'} rightLabel={'Bonds'} onChange={(e) => log(`${e.left}% / ${e.right}%`)} />
    </div>
  )
}
