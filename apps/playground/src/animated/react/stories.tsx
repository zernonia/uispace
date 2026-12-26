/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Stories } from '@registry/react/stories'
import { useLog } from '../../components/react/log'
import { tripStories, storyAuthor, storyFace } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Stories items={tripStories} author={storyAuthor} avatar={storyFace} time={'2 h'} onChange={(e) => log(`Story ${e.index + 1}: ${e.item.title}`)} onClose={(e) => log(`Closed${e.swiped ? " with a swipe" : ""}`)} onEnd={(e) => log(`That was the last one`)} />
  )
}
