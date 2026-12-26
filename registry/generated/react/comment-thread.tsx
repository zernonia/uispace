'use client'
// Generated from registry/comment-thread/comment-thread.spec.mjs: edit the spec, then run `pnpm generate`.
// A comment thread with avatars, likes that pop and count up, and replies that unfold under their comment.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createCommentThread, type ThreadComment } from '@uispace/core/comment-thread'

export interface CommentThreadProps {
  comments: ThreadComment[]
  onLike?: (event: { id: string; liked: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CommentThread(props: CommentThreadProps) {
  const [controller] = useState(() => createCommentThread({ comments: props.comments }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['ul']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onLike: props.onLike })
  })
  useEffect(() => controller.setComments(props.comments), [controller, props.comments])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'comment-thread', controller: controller, agent: {'actions':{'toggle':'Unfold or fold the replies under a comment: pass its id.','like':'Like or unlike a comment: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <ul data-slot="comment-thread" data-us="" ref={root} className={props.className}>
      {state.comments.map((c) => (
        <li key={c.id} data-slot="comment-thread-item" style={{ '--i': c.i } as CSSProperties}>
          <article data-slot="comment-thread-comment">
            <span data-slot="comment-thread-avatar" aria-hidden="true" style={{ '--hue': c.hue } as CSSProperties}>
              {c.avatar ? (
                <img data-slot="comment-thread-photo" alt="" draggable="false" decoding="async" src={c.avatar} />
              ) : null}
              {c.initials}
            </span>
            <div data-slot="comment-thread-body">
              <p data-slot="comment-thread-meta"><b>{c.author}</b><time>{c.time}</time></p>
              <p data-slot="comment-thread-text">{c.text}</p>
              <div data-slot="comment-thread-actions">
                <button type="button" data-slot="comment-thread-like" aria-pressed={c.liked ? 'true' : 'false'} onClick={() => controller.like(c.id)}><span aria-hidden="true">♥</span>{c.likes}</button>
                {c.hasReplies ? (
                  <button type="button" data-slot="comment-thread-toggle" aria-expanded={c.open ? 'true' : 'false'} onClick={() => controller.toggle(c.id)}>{c.toggleLabel}</button>
                ) : null}
              </div>
            </div>
          </article>
          {c.open ? (
            <ul data-slot="comment-thread-replies">
              {c.replies.map((r) => (
                <li key={r.id} data-slot="comment-thread-item" style={{ '--i': r.i } as CSSProperties}>
                  <article data-slot="comment-thread-comment">
                    <span data-slot="comment-thread-avatar" aria-hidden="true" style={{ '--hue': r.hue } as CSSProperties}>
                      {r.avatar ? (
                        <img data-slot="comment-thread-photo" alt="" draggable="false" decoding="async" src={r.avatar} />
                      ) : null}
                      {r.initials}
                    </span>
                    <div data-slot="comment-thread-body">
                      <p data-slot="comment-thread-meta"><b>{r.author}</b><time>{r.time}</time></p>
                      <p data-slot="comment-thread-text">{r.text}</p>
                      <div data-slot="comment-thread-actions">
                        <button type="button" data-slot="comment-thread-like" aria-pressed={r.liked ? 'true' : 'false'} onClick={() => controller.like(r.id)}><span aria-hidden="true">♥</span>{r.likes}</button>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  )
}
