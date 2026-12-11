// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CommentThread } from '@registry/solid/comment-thread'
import { useLog } from '../../components/solid/log'
import { thread, threadSolo } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CommentThread comments={threadSolo} onLike={(e) => log(`${e.liked ? "Liked" : "Unliked"} ${e.id}`)} />
  )
}
