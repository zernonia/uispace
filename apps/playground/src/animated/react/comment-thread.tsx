/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CommentThread } from '@registry/react/comment-thread'
import { useLog } from '../../components/react/log'
import { thread } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CommentThread comments={thread} onLike={(e) => log(`${e.liked ? "Liked" : "Unliked"} ${e.id}`)} />
  )
}
