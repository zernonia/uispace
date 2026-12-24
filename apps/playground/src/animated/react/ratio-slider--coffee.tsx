/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { RatioSlider } from '@registry/react/ratio-slider'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-coffee">
      <span className="scene-who"><b>☕ Your blend</b><small>Slide between a rich and a light roast</small></span>
      <RatioSlider value={30} leftLabel={'Espresso'} rightLabel={'Milk'} step={5} sound={true} onChange={(e) => log(`${e.left}% / ${e.right}%`)} />
    </div>
  )
}
