/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { RoadmapVote } from '@registry/react/roadmap-vote'
import { useLog } from '../../components/react/log'
import { roadmapItems, stepsList } from '../items'

export function Example() {
  const log = useLog()
  return (
    <RoadmapVote heading={'What should we build next?'} subheading={'Put it in your order.'} items={roadmapItems} stages={stepsList} stage={1} onReorder={(e) => log(`Order: ${e.ids.join(", ")}`)} />
  )
}
