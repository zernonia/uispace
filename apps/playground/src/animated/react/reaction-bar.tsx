/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ReactionBar } from '@registry/react/reaction-bar'
import { useLog } from '../../components/react/log'
import { reactions } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-post">
      <span className="scene-avatar" data-who="maya"></span><span className="scene-who"><b>Maya Chen</b><small>Shipped the new onboarding flow. Week-one retention is up 9%.</small></span>
      <ReactionBar reactions={reactions} onReact={(e) => log(`${e.on ? "Added" : "Removed"} ${e.emoji}`)} />
    </div>
  )
}
