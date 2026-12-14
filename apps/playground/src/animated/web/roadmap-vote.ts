// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRoadmapVote, type RoadmapVoteElement } from '@registry/web/roadmap-vote'
import { log } from '../../components/web/log'
import { roadmapItems, stepsList } from '../items'

export function mount(root: HTMLElement) {
  defineRoadmapVote()

  const el = document.createElement('us-roadmap-vote') as RoadmapVoteElement
  const apply = () => {
    el.heading = 'What should we build next?'
    el.subheading = 'Put it in your order.'
    el.items = roadmapItems
    el.stages = stepsList
    el.stage = 1
  }
  apply()

  el.addEventListener('reorder', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Order: ${e.ids.join(", ")}`)
  })
  root.append(el)
}
