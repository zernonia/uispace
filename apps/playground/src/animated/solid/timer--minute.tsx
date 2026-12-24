// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Timer } from '@registry/solid/timer'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>🧘 Breathe</b><small>In for four, out for six</small></span>
      <Timer duration={60} onComplete={(e) => log(`${e.duration}s are up`)} />
    </div>
  )
}
