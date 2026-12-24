/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Timer } from '@registry/react/timer'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-ring">
      <span className="scene-who"><b>🧘 Breathe</b><small>In for four, out for six</small></span>
      <Timer duration={60} onComplete={(e) => log(`${e.duration}s are up`)} />
    </div>
  )
}
