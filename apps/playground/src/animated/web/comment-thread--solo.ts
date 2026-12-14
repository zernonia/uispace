// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCommentThread, type CommentThreadElement } from '@registry/web/comment-thread'
import { log } from '../../components/web/log'
import { thread, threadSolo } from '../items'

export function mount(root: HTMLElement) {
  defineCommentThread()

  const el = document.createElement('us-comment-thread') as CommentThreadElement
  const apply = () => {
    el.comments = threadSolo
  }
  apply()

  el.addEventListener('like', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.liked ? "Liked" : "Unliked"} ${e.id}`)
  })
  root.append(el)
}
