// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ReactionBar } from '@registry/solid/reaction-bar'
import { useLog } from '../../components/solid/log'
import { reactions, reactionsBusy } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-post">
      <span class="scene-avatar" data-who="maya"></span><span class="scene-who"><b>Maya Chen</b><small>Shipped the new onboarding flow. Week-one retention is up 9%.</small></span>
      <ReactionBar reactions={reactionsBusy} onReact={(e) => log(`${e.on ? "Added" : "Removed"} ${e.emoji}`)} />
    </div>
  )
}
